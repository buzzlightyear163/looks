/* fg.js — FIREGOAT, shared by every page: config, live data, countdown, the pot horizon. */
const FGC = {
  api: 'https://eopwksrxkwaageukauxf.supabase.co/rest/v1',
  key: 'sb_publishable_ca6y7bvyDU0pp4TGzBt2pw_RQ7kf8YE',
  rpc: 'https://bsc-rpc.publicnode.com',
  nye: '2027-02-05T12:00:00Z',   /* 除夕 draw: 20:00 Beijing, 5 Feb 2027 */
  cny: '2027-02-05T16:00:00Z',   /* 丁未 begins: 00:00 Beijing, 6 Feb 2027 */
  scan: 'https://bscscan.com',
};
const FG = { cfg: {}, st: {}, draws: [], ok: false, ready: false, subs: [] };
const HOURMS = 3600e3, DAYMS = 864e5;

/* ---------- data ---------- */
FG.get = async (path) => {
  const r = await fetch(FGC.api + path, { headers: { apikey: FGC.key }, cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
};
FG.on = (fn) => { FG.subs.push(fn); if (FG.ready) fn(); };
FG.load = async () => {
  try {
    const [c, s, d] = await Promise.all([
      FG.get('/config?select=token,payout,dev,min_hold,nye_at,cny_at,winners_daily,winners_nye,pot_bps,x_url,flap_url'),
      FG.get('/state?select=phase,creation_block,launch_ts,scanned_to,nye_reserve_wei,total_paid_wei,payout_balance_wei,pending_tax_wei,pot_now_wei,nye_now_wei,holders_known,next_draw_id,next_draw_at,last_tick'),
      FG.get('/draws?select=id,kind,due_at,status,seed_block,seed_hash,seed_ts,snapshot_block,balance_wei,reserve_before_wei,envelope_wei,to_nye_wei,nye_after_wei,eligible,total_weight,winners,note,paid_at&order=due_at.asc'),
    ]);
    FG.cfg = c[0] || {}; FG.st = s[0] || {}; FG.draws = d || []; FG.ok = true;
  } catch (e) { FG.ok = false; }
  FG.ready = true;
  FG.subs.forEach((f) => { try { f(); } catch (e) { console.error(e); } });
};
FG.start = () => { FG.load(); setInterval(FG.load, 20000); };
FG.live = () => FG.ok && !!FG.st.launch_ts;

/* ---------- format ---------- */
FG.wei = (w) => { try { return Number(BigInt(String(w || '0').split('.')[0]) / 10n ** 12n) / 1e6; } catch (e) { return 0; } };
FG.bnb = (w, d) => { const v = typeof w === 'number' ? w : FG.wei(w); const dg = d ?? (v >= 100 ? 1 : v >= 10 ? 2 : 3); return NN.num(v, dg); };
FG.short = (a) => (a ? a.slice(0, 6) + '…' + a.slice(-4) : '');
FG.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
FG.addrUrl = (a) => `${FGC.scan}/address/${a}`;
FG.txUrl = (h) => `${FGC.scan}/tx/${h}`;
FG.blockUrl = (b) => `${FGC.scan}/block/${b}`;
FG.buyUrl = () => FG.cfg.flap_url || (FG.cfg.token ? `https://flap.sh/bnb/${FG.cfg.token}` : 'https://flap.sh');
const pad2 = (n) => String(n).padStart(2, '0');
FG.hms = (ms) => { ms = Math.max(0, ms); return `${pad2(Math.floor(ms / HOURMS))}:${pad2(Math.floor((ms % HOURMS) / 6e4))}:${pad2(Math.floor((ms % 6e4) / 1e3))}`; };
FG.bj = (t) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(t));
FG.local = (t) => new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(t));
FG.day = (t) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', month: 'short', day: 'numeric' }).format(new Date(t));
FG.drawName = (d) => d.kind === 'nye' ? '除夕 · New Year\'s Eve' : d.kind === 'hourly' ? `Hour ${Number(d.id.slice(1))} of day one` : FG.day(d.due_at);

/* ---------- schedule (same rules as the payout engine) ---------- */
FG.schedule = (launchMs, nyeMs) => {
  const out = [];
  for (let k = 1; k <= 24; k++) { const t = Math.floor((launchMs + k * HOURMS) / 6e4) * 6e4; if (t < nyeMs) out.push({ id: 'h' + pad2(k), kind: 'hourly', due: t }); }
  const end = launchMs + 24 * HOURMS, e = new Date(end);
  let d = Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate(), 12, 0, 0);
  if (d <= end) d += DAYMS;
  for (; d < nyeMs; d += DAYMS) out.push({ id: 'd' + new Date(d).toISOString().slice(0, 10), kind: 'daily', due: d });
  out.push({ id: 'nye', kind: 'nye', due: nyeMs });
  return out;
};
/** One tine per day from launch to New Year's Eve: day one holds its 24 hourly envelopes. */
FG.days = () => {
  const nye = Date.parse(FG.cfg.nye_at || FGC.nye), now = Date.now();
  const launch = FG.st.launch_ts ? Date.parse(FG.st.launch_ts) : null;
  const days = [];
  let d;
  if (launch) {
    days.push({ key: 'day1', t: launch, hourly: true, bnb: 0, done: false });
    const end = launch + 24 * HOURMS, e = new Date(end);
    d = Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate(), 12, 0, 0); if (d <= end) d += DAYMS;
  } else {
    const n = new Date(now); d = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 12, 0, 0); if (d <= now) d += DAYMS;
  }
  for (; d < nye; d += DAYMS) days.push({ key: 'd' + new Date(d).toISOString().slice(0, 10), t: d, bnb: 0, done: false });
  for (const dr of FG.draws) {
    const b = dr.kind === 'hourly' ? days[0] : days.find((x) => x.key === dr.id);
    if (!b || !b.key) continue;
    b.bnb += FG.wei(dr.envelope_wei);
    if (dr.kind === 'daily' && dr.status !== 'signed') b.done = true;
    if (dr.id === 'h24' && dr.status !== 'signed') b.done = true;
  }
  const nx = FG.st.next_draw_id;
  let cur = !nx ? 0 : nx.startsWith('h') ? 0 : days.findIndex((x) => x.key === nx);
  if (cur < 0) cur = Math.max(0, days.findIndex((x) => !x.done));
  return { days, cur, nye, nextKind: nx ? (nx.startsWith('h') ? 'hourly' : nx === 'nye' ? 'nye' : 'daily') : 'daily' };
};
FG.nextDue = () => {
  if (FG.st.next_draw_at) return Date.parse(FG.st.next_draw_at);
  const now = Date.now(), n = new Date(now); let d = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 12, 0, 0); if (d <= now) d += DAYMS; return d;
};

/* ---------- chrome: countdown in the rail, menu, buy links ---------- */
FG.chrome = () => {
  const days = document.getElementById('cdDays'), clock = document.getElementById('cdClock');
  const tick = () => {
    const ms = Math.max(0, Date.parse(FG.cfg.cny_at || FGC.cny) - Date.now());
    if (days) days.textContent = Math.floor(ms / DAYMS);
    if (clock) clock.textContent = FG.hms(ms % DAYMS);
  };
  tick(); setInterval(tick, 1000);
  FG.on(() => document.querySelectorAll('[data-buy]').forEach((a) => (a.href = FG.buyUrl())));
};

/* ---------- the pot horizon: one tine per day, today glows, the red one is New Year's Eve ---------- */
FG.field = function (box, hz, tags, opt = {}) {
  const cg = document.createElement('canvas'), cr = document.createElement('canvas');
  cg.setAttribute('aria-hidden', 'true'); cr.setAttribute('aria-hidden', 'true'); box.append(cg, cr);
  const tagT = tags && tags.today, tagN = tags && tags.nye;
  const K = .5, st = { tines: [], red: null, beads: [], reds: [], sparks: [], rsparks: [], last: 0, drop: 0 };
  const RED = [[0, '#000000'], [.12, '#1a0202'], [.26, '#5c0907'], [.38, '#a8140f'], [.5, '#d7261e'], [.62, '#ff4a3a'], [.75, '#ff8a6e'], [.88, '#ffcbb8'], [1, '#fff3ec']];
  let fg = null, fr = null, W = 0, H = 0, stop = () => {}, plan = FG.days(), lastPot = -1;
  const layout = () => {
    if (!W) return;
    plan = FG.days();
    const mob = W < 600, tab = W < 1100, n = plan.days.length, cur = plan.cur;
    let a = 0, b = n - 1;
    if (opt.window) { a = Math.max(0, cur - (opt.back ?? 2)); b = Math.min(n - 1, a + opt.window - 1); }
    else if (mob) { a = Math.max(0, cur - 5); b = Math.min(n - 1, a + 12); }
    else if (tab) { a = Math.max(0, cur - 8); b = Math.min(n - 1, a + 27); }
    let x0 = W >= 900 ? Math.max(W * .065, 128) : W * (mob ? .07 : .065), x1 = W - W * (mob ? .08 : .065);
    if (opt.range) { x0 = W * opt.range[0]; x1 = W * opt.range[1]; }
    const gap = (x1 - x0) / Math.max(1, b - a + 2);
    const pot = FG.wei(FG.st.pot_now_wei), maxB = Math.max(...plan.days.map((d) => d.bnb), pot, .25);
    const old = new Map(st.tines.map((t) => [t.key, t]));
    st.tines = [];
    for (let i = a; i <= b; i++) {
      const d = plan.days[i], prev = old.get(d.key), kind = i === cur ? 'today' : d.done || i < cur ? 'paid' : 'next';
      const val = kind === 'today' ? Math.max(pot, d.bnb) : d.bnb;
      st.tines.push({ key: d.key, x: x0 + gap * (i - a), kind, s: Math.sqrt(val / maxB), h: prev ? prev.h : 0, flare: prev ? prev.flare : 0, ph: prev ? prev.ph : Math.random() * 6 });
    }
    const nyeV = FG.wei(FG.st.nye_now_wei);
    st.red = { x: x1, h: st.red ? st.red.h : 0, flare: st.red ? st.red.flare : 0, s: Math.min(1, .62 + .38 * Math.sqrt(nyeV / Math.max(maxB * 8, 1))) };
    st.today = st.tines.find((t) => t.kind === 'today');
    if (tagT) tagT.textContent = plan.nextKind === 'hourly' ? 'This hour · 8 holders' : plan.nextKind === 'nye' ? '除夕 tonight' : 'Today · 8 holders';
    /* a jump in the pot since the last read: tax just dropped in */
    if (lastPot >= 0 && pot > lastPot + 1e-6) st.drop = 0;
    lastPot = pot;
  };
  const setup = () => {
    stop(); W = box.clientWidth; H = box.clientHeight;
    const fw = Math.max(40, Math.round(W * K)), fh = Math.max(40, Math.round(H * K));
    fg = NN.field(cg, fw, fh, [[0, '#000000'], ...NN.theme().heat.slice(1)]);
    fr = NN.field(cr, fw, fh, RED);
    layout(); stop = NN.loop(box, draw, 60);
  };
  function draw(t) {
    const now = performance.now(), dt = Math.min(.05, st.last ? (now - st.last) / 1000 : 0); st.last = now;
    const G = fg.g, R = fr.g;
    G.setTransform(1, 0, 0, 1, 0, 0); fg.begin(); G.setTransform(K, 0, 0, K, 0, 0);
    R.setTransform(1, 0, 0, 1, 0, 0); fr.begin(); R.setTransform(K, 0, 0, K, 0, 0);
    const rim = hz.rim, at = hz.rimAt;
    if (rim && st.tines.length) {
      const grow = Math.min(1, Math.max(0, (rim.intro - .62) / .38)) * Math.max(0, 1 - 1.6 * rim.dive), mob = W < 600, cx = rim.cx;
      const env = (x) => mob ? Math.min(64, H * (.03 + .1 * Math.pow(Math.min(1, Math.abs(x - cx) / (W / 2)), 1.2))) : H * (.036 + .22 * Math.pow(Math.min(1, Math.abs(x - cx) / (W / 2)), 1.35));
      const lw = mob ? .85 : 1, dig = mob ? 10 : 15, lane = dig * .7;
      const line = (g, x0, y0, x1, y1, layers, b) => { for (const [w, a] of layers) { g.globalAlpha = a * b; g.lineWidth = w * lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } };
      const dot = (g, x, y, r, a) => { g.globalAlpha = a; g.beginPath(); g.arc(x, y, Math.max(.2, r * lw), 0, 7); g.fill(); };
      for (const tn of st.tines) {
        const base = at(tn.x); if (base == null) { tn.base = null; continue; }
        tn.flare *= Math.exp(-dt * 2.2);
        if (tn.kind === 'next') {
          const target = grow * (opt.ember || (mob ? 14 : 20));
          tn.h += (target - tn.h) * Math.min(1, dt * 3);
          tn.base = base; tn.top = base - tn.h; tn.lane = base + lane;
          const tw = .6 + .4 * Math.sin(t * 1.3 + tn.ph);
          line(G, tn.x, base - 3, tn.x, tn.top, [[6, .05], [1.2, .34]], grow * (.55 + .2 * tw));
          dot(G, tn.x, tn.top, 1.9, .75 * grow * tw);
          continue;
        }
        const today = tn.kind === 'today';
        const target = grow * env(tn.x) * (.3 + .7 * tn.s) * (today ? 1 + .04 * Math.sin(t * 2.4) : 1);
        tn.h += (target - tn.h) * Math.min(1, dt * 3.2);
        tn.base = base; tn.lane = base + lane; tn.top = base - tn.h;
        const b = grow > 0 ? (today ? .95 : .5) + .5 * tn.flare : 0;
        line(G, tn.x, base + dig * grow, tn.x, tn.top, today ? [[22, .05], [9, .12], [3, .3], [1.3, .75]] : [[14, .03], [5, .07], [2, .2], [1, .5]], b);
        dot(G, tn.x, tn.top, (today ? 3 : 2) + 3.4 * tn.flare, (today ? .9 : .55) * b);
        if (today) dot(G, tn.x, tn.top, 9 + 3 * Math.sin(t * 2.4), .1 * b);
      }
      const rd = st.red, rb = at(rd.x);
      if (rb != null) {
        rd.flare *= Math.exp(-dt * 1.8);
        const target = grow * env(rd.x) * 1.2 * rd.s;
        rd.h += (target - rd.h) * Math.min(1, dt * 2.4);
        rd.base = rb; rd.lane = rb + lane; rd.top = rb - rd.h;
        const b = grow * (1 + .5 * rd.flare);
        line(R, rd.x, rb + dig * grow, rd.x, rd.top, [[34, .05], [14, .12], [4.4, .32], [1.8, .85]], b);
        dot(R, rd.x, rd.top, 3.6 + 4 * rd.flare, .95 * b);
        dot(R, rd.x, rd.top, 14 + 4 * Math.sin(t * 1.7), .09 * b);
      }
      const td = st.today, rate = FG.live() ? (mob ? 1.1 : 1.6) : (mob ? .35 : .5);
      if (td && td.base != null && grow > .6) {
        if (Math.random() < dt * rate) { const dir = Math.random() < .5 ? 1 : -1; st.beads.push({ dir, x: td.x - dir * (70 + 300 * Math.random()), v: 130 + 140 * Math.random(), a: .7 + .3 * Math.random() }); }
        if (now > st.drop) { st.drop = now + 7000 + 5000 * Math.random(); for (let k = 0; k < 4; k++) setTimeout(() => { td.flare = 1; st.sparks.push({ tn: td, t0: performance.now() }); }, k * 140); }
      }
      st.beads = st.beads.filter((p) => {
        p.x += p.dir * p.v * dt;
        if (!p.hit && td && p.dir * (p.x - td.x) >= 0) { p.hit = now; td.flare = Math.min(1, td.flare + .5); st.sparks.push({ tn: td, t0: now }); st.reds.push({ x: td.x, v: 420 + 160 * Math.random(), a: .85 }); }
        const fade = p.hit ? 1 - (now - p.hit) / 700 : Math.min(1, Math.abs(p.x - (td ? td.x : 0) + p.dir * 370) / 60 + .2);
        if (fade <= 0 || p.x < -40 || p.x > W + 40) return false;
        const yb = at(p.x); if (yb == null) return false;
        const len = 18 + .1 * p.v, xa = p.x - p.dir * len, ya = at(xa); if (ya == null) return false;
        const a = p.a * Math.max(0, Math.min(1, fade)) * (p.hit ? .5 : 1);
        line(G, xa, ya + lane, p.x, yb + lane, [[9, .05], [3, .16], [1.2, .5]], a);
        dot(G, p.x, yb + lane, 4.6, .12 * a); dot(G, p.x, yb + lane, 2.3, .95 * a);
        return true;
      });
      st.reds = st.reds.filter((p) => {
        p.x += p.v * dt;
        if (p.x >= rd.x) { rd.flare = Math.min(1, rd.flare + .35); st.rsparks.push({ t0: now }); return false; }
        const yb = at(p.x); if (yb == null) return false;
        const xa = p.x - 34, ya = at(xa); if (ya == null) return false;
        line(R, xa, ya + lane, p.x, yb + lane, [[8, .06], [2.6, .22], [1.1, .6]], p.a);
        dot(R, p.x, yb + lane, 2, .9 * p.a);
        return true;
      });
      st.sparks = st.sparks.filter((s) => {
        const u = (now - s.t0) / 900; if (u >= 1.4 || s.tn.base == null) return false;
        const e = 1 - Math.pow(1 - Math.min(1, u), 3), y = s.tn.lane - (s.tn.lane - s.tn.top) * e, a = u < 1 ? 1 : 1 - (u - 1) / .4;
        line(G, s.tn.x, Math.min(s.tn.lane, y + 26), s.tn.x, y, [[6, .14], [2.4, .4]], a);
        dot(G, s.tn.x, y, u < 1 ? 2.3 : 2.3 + 6 * (u - 1), a * (u < 1 ? 1 : .7));
        return true;
      });
      st.rsparks = st.rsparks.filter((s) => {
        const u = (now - s.t0) / 1100; if (u >= 1.4 || rd.base == null) return false;
        const e = 1 - Math.pow(1 - Math.min(1, u), 3), y = rd.lane - (rd.lane - rd.top) * e, a = u < 1 ? 1 : 1 - (u - 1) / .4;
        line(R, rd.x, Math.min(rd.lane, y + 30), rd.x, y, [[7, .16], [2.6, .45]], a);
        dot(R, rd.x, y, u < 1 ? 2.6 : 2.6 + 7 * (u - 1), a * (u < 1 ? 1 : .7));
        return true;
      });
      const on = grow > .85;
      if (tagT && td && td.top != null) { tagT.style.transform = `translate(${Math.round(Math.max(W >= 900 ? 112 : 8, td.x - tagT.offsetWidth / 2))}px,${Math.round(td.top - 34)}px)`; tagT.toggleAttribute('data-on', on); }
      if (tagN && rd.top != null) { tagN.style.transform = `translate(${Math.round(Math.min(W - tagN.offsetWidth - 8, rd.x - tagN.offsetWidth / 2))}px,${Math.round(rd.top - 38)}px)`; tagN.toggleAttribute('data-on', on); }
    }
    G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; R.setTransform(1, 0, 0, 1, 0, 0); R.globalAlpha = 1;
    fg.present(3.2, 1.2, .018, Math.floor(t * 24), .95);
    fr.present(3.4, 1.25, .018, Math.floor(t * 24) + 7, .95);
  }
  setup();
  new ResizeObserver(() => { if (Math.abs(box.clientWidth - W) > 2 || Math.abs(box.clientHeight - H) > 2) setup(); }).observe(box);
  FG.on(layout);
};

/* ---------- count a number up to its value, then follow it ---------- */
FG.follow = (el, get, digits) => {
  let shown = 0; const t0 = performance.now();
  (function step(now) {
    const to = get(), k = Math.min(1, (now - t0) / 1400);
    shown = k < 1 ? to * (1 - Math.pow(1 - k, 3)) : shown + (to - shown) * .1;
    el.textContent = NN.num(shown, typeof digits === 'function' ? digits(to) : digits);
    requestAnimationFrame(step);
  })(t0);
};
FG.digits = (v) => (v >= 100 ? 1 : v >= 10 ? 2 : 3);
