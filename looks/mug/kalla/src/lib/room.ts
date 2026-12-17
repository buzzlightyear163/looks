// WebGL exhibition hall: a rounded corridor with twelve framed artworks and a gateway at the end,
// rendered in two passes (scene + lens/refraction post-process). Ported from the reference room.js.
import { brand } from '../config/brand'
import { smooth } from './format'

type V3 = number[]
type Col = number[]

function buildAtlas(images: HTMLImageElement[]) {
  const atlas = document.createElement('canvas')
  const tile = 512
  atlas.width = tile * 4
  atlas.height = tile * 3
  const ctx = atlas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, atlas.width, atlas.height)
  images.forEach((img, id) => {
    if (!img.naturalWidth) return
    const scale = tile / Math.max(img.naturalWidth, img.naturalHeight)
    const w = img.naturalWidth * scale
    const h = img.naturalHeight * scale
    ctx.imageSmoothingEnabled = img.naturalWidth > 128
    ctx.drawImage(img, (id % 4) * tile + (tile - w) / 2, Math.floor(id / 4) * tile + (tile - h) / 2, w, h)
  })
  return atlas
}

export type RenderRoom = (p: number, v: number, px: number, py: number) => void

function createRoom(gl: WebGLRenderingContext, sheet: TexImageSource, gateway: TexImageSource): RenderRoom {
  const canvas = gl.canvas as HTMLCanvasElement
  const vs = `attribute vec3 aPos;attribute vec3 aColor;attribute vec2 aUV;attribute float aTex;uniform mat4 uView;uniform mat4 uProj;varying vec3 vColor;varying vec2 vUV;varying float vTex;varying float vDepth;void main(){vec4 p=uView*vec4(aPos,1.);vDepth=-p.z;gl_Position=uProj*p;vColor=aColor;vUV=aUV;vTex=aTex;}`
  const fs = `precision mediump float;varying vec3 vColor;varying vec2 vUV;varying float vTex;varying float vDepth;uniform sampler2D uAtlas;uniform sampler2D uLogo;void main(){vec3 c=vColor;float alpha=1.;if(vTex>1.5){vec4 l=texture2D(uLogo,vUV);if(l.a<.004)discard;alpha=l.a;c=l.rgb*vColor;}else if(vTex>.5){c=texture2D(uAtlas,vUV).rgb*vColor;}float fog=1.-exp(-max(0.,vDepth)*.011);c=mix(c,vec3(.96,.965,.967),fog*.65);gl_FragColor=vec4(c,alpha);}`
  const pvs = `attribute vec2 pos;varying vec2 uv;void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}`
  const pfs = `precision highp float;varying vec2 uv;uniform sampler2D tex;uniform vec2 res;uniform float progress,velocity,mobile;vec3 samp(vec2 p){return texture2D(tex,clamp(p,vec2(.001),vec2(.999))).rgb;}void main(){vec2 aspect=vec2(res.x/res.y,1.);vec2 q=(uv-.5)*aspect;float r2=dot(q,q);float k=mix(.105,.065,mobile);vec2 d=q*(1.+k*r2)/aspect;vec2 base=.5+d;float acc=smoothstep(.35,.49,progress)*(1.-smoothstep(.67,.78,progress));float v=acc*velocity;float portal=smoothstep(.835,.965,progress);float rad=length(q);vec2 direction=normalize(q+vec2(.0001))/aspect;float bend=portal*.22/(rad+.20);base=.5+d*(1.+bend);float shift=(v*.006+portal*.012)*min(1.,rad*1.4);vec3 c=vec3(samp(base+direction*shift).r,samp(base).g,samp(base-direction*shift).b);c=mix(c,samp(base+direction*v*.014*rad),v*.20);float aperture=smoothstep(.84,.918,progress);float mask=1.-smoothstep(aperture-.14,aperture+.12,rad);c=mix(c,vec3(1.),mask*smoothstep(.84,.91,progress));c=mix(c,vec3(1.),smoothstep(.885,.93,progress));gl_FragColor=vec4(c,1.);}`

  function program(v: string, f: string) {
    const p = gl.createProgram()!
    for (const [type, src] of [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f],
    ] as [number, string][]) {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s) || 'shader')
      gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) || 'link')
    return p
  }
  const scene = program(vs, fs),
    post = program(pvs, pfs)
  const vertices: number[] = []
  const vec = (a: V3, b: V3, t: number) => a.map((v, i) => v + (b[i] - v) * t)
  const color = (x: number): Col => [x, x, x]
  function tri(a: V3, b: V3, c: V3, ca: Col, cb: Col, cc: Col, ta = [0, 0], tb = [0, 0], tc = [0, 0], tex = 0) {
    for (const [p, col, u] of [
      [a, ca, ta],
      [b, cb, tb],
      [c, cc, tc],
    ])
      vertices.push(...p, ...col, ...u, tex)
  }
  function quad(
    a: V3,
    b: V3,
    c: V3,
    d: V3,
    col: Col | Col[],
    tex = 0,
    uv = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ],
  ) {
    const cols = (typeof col[0] === 'number' ? [col, col, col, col] : col) as Col[]
    tri(a, b, c, cols[0], cols[1], cols[2], uv[0], uv[1], uv[2], tex)
    tri(a, c, d, cols[0], cols[2], cols[3], uv[0], uv[2], uv[3], tex)
  }
  function box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: Col) {
    const A = [x0, y0, z0],
      B = [x1, y0, z0],
      C = [x1, y1, z0],
      D = [x0, y1, z0],
      E = [x0, y0, z1],
      F = [x1, y0, z1],
      G = [x1, y1, z1],
      H = [x0, y1, z1]
    quad(A, B, C, D, c)
    quad(F, E, H, G, c)
    quad(E, A, D, H, c.map((x) => x * 0.93))
    quad(B, F, G, C, c.map((x) => x * 0.96))
    quad(D, C, G, H, c.map((x) => Math.min(1, x * 1.04)))
    quad(E, F, B, A, c.map((x) => x * 0.87))
  }
  // Rounded architectural cross-section, continuous wall-to-ceiling and floor coves.
  function profile(w: number, h: number, r: number) {
    const p: number[][] = []
    for (const [cx, cy, start] of [
      [w - r, r, -90],
      [w - r, h - r, 0],
      [-w + r, h - r, 90],
      [-w + r, r, 180],
    ])
      for (let j = 0; j <= 20; j++) {
        const t = ((start + (j * 90) / 20) * Math.PI) / 180
        p.push([cx + r * Math.cos(t), cy + r * Math.sin(t)])
      }
    return p
  }
  function shell(z0: number, z1: number, w: number, h: number, r: number) {
    const p = profile(w, h, r)
    function lit(pt: number[], z: number): Col {
      const x = pt[0],
        y = pt[1],
        contact = Math.exp(-y * 1.75),
        side = 12 * Math.tanh(x * 0.3),
        near = Math.min(Math.abs(z + 8.2), Math.abs(z + 23.8), Math.abs(z + 39))
      const bay = Math.exp(-Math.pow(near / 0.68, 2))
      let v =
        y < 0.22
          ? 219 + 20 * Math.exp(-Math.pow((x - 0.35) / 3.6, 2))
          : y > h - 0.22
            ? 239 + 8 * Math.exp(-Math.pow((x + 1.5) / 2.5, 2))
            : 224 + 18 * Math.sin((Math.PI * y) / h) + side * 0.5 - 20 * contact
      v -= bay * 10
      v += 5 * Math.cos(z * 0.23)
      return [(v + 1) / 255, (v + 0.5) / 255, v / 255]
    }
    const segments = Math.ceil((z0 - z1) / 0.7)
    for (let k = 0; k < segments; k++) {
      const za = z0 + ((z1 - z0) * k) / segments,
        zb = z0 + ((z1 - z0) * (k + 1)) / segments
      for (let j = 0; j < p.length; j++) {
        const a = p[j],
          b = p[(j + 1) % p.length]
        quad([...a, za], [...b, za], [...b, zb], [...a, zb], [lit(a, za), lit(b, za), lit(b, zb), lit(a, zb)])
      }
    }
  }
  shell(5, -43, 4.7, 5.7, 1.65)
  shell(-43, -62, 6.5, 7, 1.52)
  // Rib reveals and recessed lighting trace real cross sections
  function rib(z: number, w: number, h: number, r: number) {
    const p = profile(w, h, r),
      q = profile(w - 0.085, h - 0.12, r - 0.05)
    for (let j = 0; j < p.length; j++) {
      const k = (j + 1) % p.length
      quad([...p[j], z], [...p[k], z], [...q[k], z - 0.16], [...q[j], z - 0.16], color(0.84))
      quad([...q[j], z - 0.16], [...q[k], z - 0.16], [...q[k], z - 0.25], [...q[j], z - 0.25], color(0.99))
    }
  }
  for (const z of [-8.2, -23.8, -39]) rib(z, 4.7, 5.7, 1.65)
  rib(-48, 6.5, 7, 1.52)
  // Narrow floor inlays and overhead recessed diffuse light channels.
  for (const x of [-1.75, 2.85]) {
    const r = x < 0 ? 0.3 : 0.1
    box(x - r, 5.58, 4, x + r, 5.59, -43, color(0.81))
    box(x - r * 0.8, 5.565, 4, x + r * 0.8, 5.575, -43, color(1))
  }
  // End chamber partition with a genuine opening into wider space.
  for (const side of [-1, 1]) box(side < 0 ? -6.5 : 4.7, 0, -43.12, side < 0 ? -4.7 : 6.5, 7, -43, color(0.93))
  box(-4.7, 5.7, -43.12, 4.7, 7, -43, color(0.95))
  // Twelve independently positioned artwork planes with slim physical framing.
  function frameProfile(z: number, y: number, half: number, r: number) {
    const out: number[][] = []
    for (const [cz, cy, start] of [
      [z + half - r, y + half - r, 0],
      [z - half + r, y + half - r, 90],
      [z - half + r, y - half + r, 180],
      [z + half - r, y - half + r, 270],
    ])
      for (let i = 0; i <= 10; i++) {
        const t = ((start + i * 9) * Math.PI) / 180
        out.push([cz + r * Math.cos(t), cy + r * Math.sin(t)])
      }
    return out
  }
  function roundedFace(x: number, z: number, y: number, half: number, r: number, light: number, dark: number) {
    const p = frameProfile(z, y, half, r),
      c = [x, y, z]
    const shade = (pt: number[]) => color(dark + (light - dark) * ((pt[1] - y + half) / (2 * half)))
    for (let i = 0; i < p.length; i++) {
      const k = (i + 1) % p.length
      tri(c, [x, p[i][1], p[i][0]], [x, p[k][1], p[k][0]], color((light + dark) * 0.5), shade(p[i]), shade(p[k]))
    }
  }
  function bevelFrame(x0: number, x1: number, z: number, y: number, a: number, b: number, r0: number, r1: number, light: number, dark: number) {
    const p = frameProfile(z, y, a, r0),
      q = frameProfile(z, y, b, r1)
    for (let i = 0; i < p.length; i++) {
      const k = (i + 1) % p.length
      const shade = (p[i][1] + p[k][1] - 2 * y + 2 * a) / (4 * a)
      quad([x0, p[i][1], p[i][0]], [x0, p[k][1], p[k][0]], [x1, q[k][1], q[k][0]], [x1, q[i][1], q[i][0]], color(dark + (light - dark) * shade))
    }
  }
  for (let j = 0; j < 6; j++)
    for (const side of [-1, 1]) {
      const id = j * 2 + (side === 1 ? 1 : 0),
        z = -3.3 - j * 6.1 + (side === 1 ? -0.55 : 0),
        size = 2.08 + (j % 4 === 0 ? 0.1 : j % 4 === 1 ? -0.06 : 0.05),
        y = 2.85 + ((j % 3) - 1) * 0.035 + (side === 1 ? 0.015 : 0)
      bevelFrame(side * 4.698, side * 4.69, z, y, size * 0.68, size * 0.615, 0.14, 0.1, 0.91, 0.79)
      bevelFrame(side * 4.69, side * 4.56, z, y, size * 0.615, size * 0.59, 0.1, 0.075, 0.92, 0.67)
      bevelFrame(side * 4.56, side * 4.54, z, y, size * 0.59, size * 0.565, 0.075, 0.06, 0.99, 0.87)
      roundedFace(side * 4.54, z, y, size * 0.565, 0.06, 0.985, 0.935)
      roundedFace(side * 4.522, z, y, size * 0.51, 0.021, 0.43, 0.68)
      const xf = side * 4.5,
        u = (id % 4) / 4,
        v = Math.floor(id / 4) / 3,
        pad = 0.001,
        us = [u + pad, u + 1 / 4 - pad],
        vs2 = [v + pad, v + 1 / 3 - pad],
        s = size * 0.493,
        zL = side < 0 ? z + s : z - s,
        zR = side < 0 ? z - s : z + s
      quad([xf, y - s, zL], [xf, y - s, zR], [xf, y + s, zR], [xf, y + s, zL], color(1), 1, [
        [us[0], vs2[1]],
        [us[1], vs2[1]],
        [us[1], vs2[0]],
        [us[0], vs2[0]],
      ])
    }
  // Chamber aperture set behind an extruded gateway mark.
  box(-6.5, 0, -62, 6.5, 7, -61.8, color(0.91))
  const gw = 9.4,
    gh = 4.63,
    gy = 3.12,
    gz = -55.4
  // Deep sculptural backing behind the openings, physically separated from the mark.
  for (const side of [-1, 1]) {
    const cx = side * 2.02
    const r = 1.71
    for (let j = 0; j < 64; j++) {
      const t = (j * Math.PI * 2) / 64,
        t2 = ((j + 1) * Math.PI * 2) / 64
      const a = [cx + r * Math.cos(t), gy + 1.16 * Math.sin(t), -55.59],
        b = [cx + r * Math.cos(t2), gy + 1.16 * Math.sin(t2), -55.59]
      tri([cx, gy, -55.59], a, b, color(0.035), color(0.035), color(0.035))
    }
  }
  // The mark is the front of the gateway. Its transparent openings are preserved.
  const logoUV = [
    [0, 1],
    [1, 1],
    [1, 0],
    [0, 0],
  ]
  for (let d = 0.15; d > 0.04; d -= 0.055) {
    const zz = gz - d
    quad([-gw / 2, gy - gh / 2, zz], [gw / 2, gy - gh / 2, zz], [gw / 2, gy + gh / 2, zz], [-gw / 2, gy + gh / 2, zz], color(0.24), 2, logoUV)
  }
  quad([-gw / 2, gy - gh / 2, gz], [gw / 2, gy - gh / 2, gz], [gw / 2, gy + gh / 2, gz], [-gw / 2, gy + gh / 2, gz], color(1), 2, logoUV)

  const vbo = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW)
  const count = vertices.length / 9
  const quadbuf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quadbuf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)
  function texture(image: TexImageSource) {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return t
  }
  const atlas = texture(sheet),
    logo = texture(gateway)
  const frame = gl.createFramebuffer(),
    target = gl.createTexture(),
    depth = gl.createRenderbuffer()
  let W = 0,
    H = 0
  function resize() {
    const dpr = Math.min(devicePixelRatio, innerWidth < 750 ? 1.5 : 1.7),
      w = Math.round(canvas.clientWidth * dpr),
      h = Math.round(canvas.clientHeight * dpr)
    if (!w || !h || (w === W && h === H)) return
    W = w
    H = h
    canvas.width = w
    canvas.height = h
    gl.bindTexture(gl.TEXTURE_2D, target)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    for (const [p, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, p, v)
    gl.bindRenderbuffer(gl.RENDERBUFFER, depth)
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, W, H)
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0)
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth)
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('Unable to load the gallery framebuffer')
  }
  const sub = (a: V3, b: V3) => a.map((x, i) => x - b[i]),
    dot = (a: V3, b: V3) => a.reduce((s, x, i) => s + x * b[i], 0),
    norm = (a: V3) => {
      const l = Math.hypot(...a)
      return a.map((x) => x / l)
    },
    cross = (a: V3, b: V3) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  function look(eye: V3, at: V3) {
    const z = norm(sub(eye, at)),
      x = norm(cross([0, 1, 0], z)),
      y = cross(z, x)
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1])
  }
  function perspective(fov: number, aspect: number, n = 0.72, f = 75) {
    const s = 1 / Math.tan((fov * Math.PI) / 360)
    return new Float32Array([s / aspect, 0, 0, 0, 0, s, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0])
  }
  // Six pairs of paintings, then the entrance to the gateway chamber
  function position(p: number) {
    let z
    if (p <= 0.6) z = 2.4 - (30.5 * p) / 0.6
    else if (p <= 0.79) z = -28.1 - (16.9 * (p - 0.6)) / 0.19
    else z = -45 - 14 * smooth(0.79, 0.98, p)
    const steer = smooth(0.8, 0.91, p)
    return [0.18 * Math.cos(p * 12) * (1 - smooth(0.6, 0.79, p)) + 2.2 * steer, 2.36 + 0.76 * smooth(0.6, 0.79, p), z]
  }
  return function render(p, v, px, py) {
    resize()
    if (!W || !H) return
    const eye = position(p)
    eye[0] += px * (1 - smooth(0.65, 0.88, p))
    eye[1] += py
    let dest = [-0.12 + eye[0] * 0.12, eye[1] + 0.1, eye[2] - 12]
    const steer = smooth(0.8, 0.91, p)
    dest = vec(dest, [2.2, 3.12, eye[2] - 10], steer)
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame)
    gl.viewport(0, 0, W, H)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0.965, 0.966, 0.97, 1)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.useProgram(scene)
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
    for (const [name, len, offset] of [
      ['aPos', 3, 0],
      ['aColor', 3, 3],
      ['aUV', 2, 6],
      ['aTex', 1, 8],
    ] as [string, number, number][]) {
      const loc = gl.getAttribLocation(scene, name)
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc, len, gl.FLOAT, false, 36, offset * 4)
    }
    gl.uniformMatrix4fv(gl.getUniformLocation(scene, 'uView'), false, look(eye, dest))
    gl.uniformMatrix4fv(gl.getUniformLocation(scene, 'uProj'), false, perspective((2 * Math.atan((1.12 * H) / W) * 180) / Math.PI, W / H))
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, atlas)
    gl.uniform1i(gl.getUniformLocation(scene, 'uAtlas'), 0)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, logo)
    gl.uniform1i(gl.getUniformLocation(scene, 'uLogo'), 1)
    gl.drawArrays(gl.TRIANGLES, 0, count)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.disable(gl.DEPTH_TEST)
    gl.disable(gl.BLEND)
    gl.useProgram(post)
    gl.bindBuffer(gl.ARRAY_BUFFER, quadbuf)
    const loc = gl.getAttribLocation(post, 'pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, target)
    gl.uniform1i(gl.getUniformLocation(post, 'tex'), 0)
    gl.uniform2f(gl.getUniformLocation(post, 'res'), W, H)
    gl.uniform1f(gl.getUniformLocation(post, 'progress'), p)
    gl.uniform1f(gl.getUniformLocation(post, 'velocity'), v)
    gl.uniform1f(gl.getUniformLocation(post, 'mobile'), W < H ? 1 : 0)
    gl.drawArrays(gl.TRIANGLES, 0, 6)
  }
}

export async function loadRoom(canvas: HTMLCanvasElement, images: HTMLImageElement[]) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false })
  if (!gl || images.length !== 12) throw Error('Room unavailable')
  const gateway = new Image()
  gateway.src = brand.gateway
  // A missing artwork leaves an empty frame instead of failing the whole hall
  await Promise.all([...images.map((img) => img.decode().catch(() => undefined)), gateway.decode()])
  return createRoom(gl, buildAtlas(images), gateway)
}
