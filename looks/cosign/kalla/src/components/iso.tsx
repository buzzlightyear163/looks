import { Children, isValidElement, type CSSProperties, type ReactNode, type SVGProps } from "react";
import { useInViewClass } from "../lib/inview";

/* Isometric drawing helpers – ported 1:1 from the reference. */
const C = Math.cos(Math.PI / 6);
export const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * 0.5 - z];
const pts = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export const STROKE = "#b9b9b9";
export const LINE = "#d4d4d4";
export const BRAND = "#7c42fa";
export const V_TOP = "#fff";
export const V_LEFT = "#f7f3ff";
export const V_RIGHT = "#ece4ff";
export const V_STROKE = "#a98af5";

type BoxProps = {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  top?: string;
  left?: string;
  right?: string;
  stroke?: string;
  sw?: number;
  className?: string;
  opacity?: number;
  children?: ReactNode;
};

export function Box({ x, y, z = 0, w, d, h, top = "#fff", left = "#f6f6f6", right = "#ececec", stroke = STROKE, sw = 1, className, opacity, children }: BoxProps) {
  const t = z + h;
  return (
    <g className={className} opacity={opacity} strokeLinejoin="round">
      <polygon points={pts([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, t), iso(x, y + d, t)])} fill={left} stroke={stroke} strokeWidth={sw} />
      <polygon points={pts([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, t), iso(x + w, y, t)])} fill={right} stroke={stroke} strokeWidth={sw} />
      <polygon points={pts([iso(x, y, t), iso(x + w, y, t), iso(x + w, y + d, t), iso(x, y + d, t)])} fill={top} stroke={stroke} strokeWidth={sw} />
      {children}
    </g>
  );
}

type PlaneProps = { x: number; y: number; z: number; w: number; d: number; fill?: string; stroke?: string; sw?: number } & Omit<SVGProps<SVGPolygonElement>, "x" | "y" | "z" | "d" | "fill" | "stroke">;
export function Plane({ x, y, z, w, d, fill = "#efefef", stroke = STROKE, sw = 1, ...rest }: PlaneProps) {
  return (
    <polygon
      points={pts([iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)])}
      fill={fill}
      stroke={stroke}
      strokeWidth={sw}
      strokeLinejoin="round"
      {...rest}
    />
  );
}

export function Disc({ cx, cy, z, r, fill = BRAND, stroke = "none", sw = 1 }: { cx: number; cy: number; z: number; r: number; fill?: string; stroke?: string; sw?: number }) {
  const [x, y] = iso(cx, cy, z);
  return <ellipse cx={x} cy={y} rx={r * C * 1.414} ry={r * 0.707} fill={fill} stroke={stroke} strokeWidth={sw} />;
}

export function Coin({ cx, cy, z, r, h = 4, top = "#fff", side = "#efefef", stroke = STROKE, className, children }: { cx: number; cy: number; z: number; r: number; h?: number; top?: string; side?: string; stroke?: string; className?: string; children?: ReactNode }) {
  const [x, y] = iso(cx, cy, z);
  const rx = r * C * 1.414;
  const ry = r * 0.707;
  return (
    <g className={className}>
      <path d={`M${x - rx},${y - h} L${x - rx},${y} A${rx},${ry} 0 0 0 ${x + rx},${y} L${x + rx},${y - h}`} fill={side} stroke={stroke} />
      <ellipse cx={x} cy={y - h} rx={rx} ry={ry} fill={top} stroke={stroke} />
      {children}
    </g>
  );
}

export function Line({ a, b, stroke = LINE, sw = 1.2, dash, className }: { a: [number, number, number]; b: [number, number, number]; stroke?: string; sw?: number; dash?: string; className?: string }) {
  const [x1, y1] = iso(...a);
  const [x2, y2] = iso(...b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} className={className} />;
}

/** SVG whose direct children drop in one by one when visible. */
export function IsoSvg({ vb, className, children }: { vb: string; className?: string; children: ReactNode }) {
  const ref = useInViewClass<SVGSVGElement & HTMLElement>();
  let n = 0;
  const kids = Children.map(children, (c) =>
    !isValidElement(c) || c.type === "defs" ? c : <g style={{ "--n": n++ } as CSSProperties}>{c}</g>,
  );
  return (
    <svg ref={ref as never} viewBox={vb} className={["iso", className].filter(Boolean).join(" ")} fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      {kids}
    </svg>
  );
}

export const isoPoly = (p: [number, number][]) => p.map((e) => e.join(",")).join(" ");
