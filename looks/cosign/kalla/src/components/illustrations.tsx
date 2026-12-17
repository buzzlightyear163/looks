import type { ReactNode } from "react";
import { BRAND, Box, Coin, Disc, IsoSvg, Line, Plane, STROKE, V_LEFT, V_RIGHT, V_STROKE, V_TOP, iso, isoPoly } from "./iso";

type P = { className?: string };

/** Step 2 – a request list on a tablet. */
export function IllWords({ className }: P) {
  const cells: ReactNode[] = [];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 4; c++) {
      const hot = r === 2 && c === 1;
      cells.push(
        <Plane
          key={`${r}-${c}`}
          x={14 + c * 44}
          y={14 + r * 17}
          z={10}
          w={36}
          d={11}
          fill={hot ? "#e9dfff" : "#f1f1f1"}
          stroke={hot ? BRAND : "#c9c9c9"}
          sw={hot ? 1.2 : 0.9}
          className={hot ? "iso-blink" : undefined}
        />,
      );
    }
  return (
    <IsoSvg vb="-182 -72 356 236" className={className}>
      <Line a={[-40, 60, 8]} b={[10, 60, 8]} dash="3 4" />
      <Box x={-110} y={40} w={70} d={50} h={18}>
        <Plane x={-100} y={50} z={18} w={50} d={8} fill="#f1f1f1" />
        <Plane x={-100} y={64} z={18} w={30} d={8} fill="#f1f1f1" />
      </Box>
      <Box x={0} y={0} w={190} d={118} h={10}>
        {cells}
      </Box>
      <g className="iso-float">
        <Line a={[78, 58, 10]} b={[78, 58, 58]} dash="2 4" stroke="#c6b2ff" />
        <Box x={56} y={36} z={58} w={46} d={46} h={12} top="#fff" right="#f0eafe" left="#f7f3ff" stroke={V_STROKE}>
          <Disc cx={79} cy={59} z={70} r={13} fill={BRAND} />
          <Disc cx={79} cy={59} z={70} r={5} fill="#fff" />
        </Box>
      </g>
    </IsoSvg>
  );
}

/** Step 2 – coins dropping into the vault. */
export function IllVault({ className }: P) {
  return (
    <IsoSvg vb="-180 -105 360 285" className={className}>
      <Plane x={-30} y={-30} z={0} w={200} d={200} fill="none" stroke="#e2e2e2" sw={1} strokeDasharray="3 5" />
      <Box x={20} y={20} w={110} d={110} h={70}>
        <Plane x={45} y={68} z={70} w={60} d={14} fill="#e9e9e9" />
        <Plane x={50} y={72} z={70} w={50} d={6} fill="#dcdcdc" stroke="#c4c4c4" sw={0.8} />
      </Box>
      <polygon points={isoPoly([iso(130, 55, 22), iso(130, 95, 22), iso(130, 95, 48), iso(130, 55, 48)])} fill="#f7f7f7" stroke={STROKE} />
      <Disc cx={130} cy={75} z={35} r={0} />
      <g className="iso-drop" style={{ animationDelay: "0s" }}>
        <Coin cx={75} cy={75} z={118} r={20} h={5} top="#f3edff" side="#e6dbff" stroke={V_STROKE}>
          <Disc cx={75} cy={75} z={123} r={9} fill={BRAND} />
        </Coin>
      </g>
      <g className="iso-drop" style={{ animationDelay: "1.4s" }}>
        <Coin cx={75} cy={75} z={118} r={20} h={5} />
      </g>
      <g className="iso-float">
        <Coin cx={-40} cy={110} z={14} r={18} h={5} />
        <Coin cx={-40} cy={110} z={24} r={18} h={5} />
        <Coin cx={-40} cy={110} z={34} r={18} h={5} top="#f3edff" side="#e6dbff" stroke={V_STROKE} />
      </g>
    </IsoSvg>
  );
}

/** Step 3 – signature scanner over the vault slots. */
export function IllScan({ className }: P) {
  return (
    <IsoSvg vb="-130 -90 330 285" className={className}>
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BRAND} stopOpacity=".55" />
          <stop offset="1" stopColor={BRAND} stopOpacity="0" />
        </linearGradient>
      </defs>
      <Box x={0} y={0} w={220} d={64} h={16}>
        {Array.from({ length: 8 }).map((_, t) => (
          <Plane key={t} x={14 + t * 25} y={16} z={16} w={18} d={32} fill={t < 5 ? "#ede6ff" : "#f1f1f1"} stroke={t < 5 ? "#b49cf7" : "#cfcfcf"} sw={0.9} />
        ))}
      </Box>
      <g className="iso-scan">
        <polygon points={isoPoly([iso(0, -8, 22), iso(0, 72, 22), iso(0, 72, -40), iso(0, -8, -40)])} fill="url(#beam)" />
        <Box x={-3} y={-10} z={16} w={6} d={84} h={6} top="#8a8a8a" left="#777" right="#999" stroke="#6b6b6b" />
      </g>
      <g className="iso-float">
        <Box x={-90} y={10} z={30} w={46} d={40} h={8} top="#fff" right="#f0eafe" left="#f7f3ff" stroke={V_STROKE}>
          <Plane x={-82} y={18} z={38} w={30} d={6} fill="#e3d7ff" stroke="#b49cf7" sw={0.8} />
          <Plane x={-82} y={30} z={38} w={20} d={6} fill="#e3d7ff" stroke="#b49cf7" sw={0.8} />
        </Box>
      </g>
      <Line a={[-44, 30, 30]} b={[0, 30, 16]} dash="2 4" stroke="#c6b2ff" />
    </IsoSvg>
  );
}

/** Signatures – stateful Merkle tree (WOTS+C leaves). */
export function IllTree({ className }: P) {
  const levels = [
    { n: 8, z: 12, size: 22 },
    { n: 4, z: 75, size: 26 },
    { n: 2, z: 138, size: 30 },
    { n: 1, z: 201, size: 34 },
  ];
  const pos = (lv: number, i: number) => {
    const step = 8 / levels[lv].n;
    return (i * step + step / 2) * 34;
  };
  return (
    <IsoSvg vb="-80 -150 335 335" className={className}>
      <Box x={-10} y={10} w={292} d={60} h={12} />
      {levels.slice(1).map((lv, t) =>
        Array.from({ length: lv.n }).map((_, a) => {
          const parent = pos(t + 1, a);
          return [0, 1].map((k) => {
            const child = pos(t, a * 2 + k);
            return <Line key={`${t}-${a}-${k}`} a={[child, 40, levels[t].z + 10]} b={[parent, 40, lv.z]} stroke={t + 1 === 3 ? "#c6b2ff" : "#cfcfcf"} />;
          });
        }),
      )}
      {levels.map((lv, t) =>
        Array.from({ length: lv.n }).map((_, i) => {
          const x = pos(t, i);
          const s = lv.size;
          const root = t === 3;
          const used = t === 0 && i < 3;
          const next = t === 0 && i === 3;
          return (
            <Box
              key={`${t}-${i}`}
              x={x - s / 2}
              y={40 - s / 2}
              z={t === 0 ? 12 : lv.z}
              w={s}
              d={s}
              h={t === 0 ? 8 : 10}
              top={root || next ? V_TOP : used ? "#e4e4e4" : "#fff"}
              left={root || next ? V_LEFT : used ? "#d9d9d9" : "#f6f6f6"}
              right={root || next ? V_RIGHT : used ? "#cfcfcf" : "#ececec"}
              stroke={root || next ? V_STROKE : undefined}
              className={next ? "iso-blink" : undefined}
            >
              {root && <Disc cx={x} cy={40} z={lv.z + 10} r={9} fill={BRAND} />}
              {next && <Disc cx={x} cy={40} z={20} r={5} fill={BRAND} />}
            </Box>
          );
        }),
      )}
      <Plane x={-4} y={70} z={12} w={280} d={0.1} fill="none" stroke="none" />
    </IsoSvg>
  );
}

/** Signatures – stateless hypertree (stacked XMSS layers). */
export function IllLayers({ className }: P) {
  return (
    <IsoSvg vb="-125 -138 250 272" className={className}>
      <Box x={0} y={0} w={130} d={130} h={10} top="#fafafa">
        {Array.from({ length: 10 }).map((_, t) => (
          <Plane key={t} x={10 + t * 11.5} y={100} z={10} w={7} d={20} fill="#eeeeee" stroke="#cfcfcf" sw={0.8} />
        ))}
      </Box>
      {[0, 1, 2, 3, 4].map((e) => {
        const top = e === 4;
        return (
          <g key={e} className="iso-layer" style={{ animationDelay: `${e * 0.18}s` }}>
            <Box x={10} y={10} z={26 + e * 24} w={110} d={110} h={8} top={top ? V_TOP : "#fff"} left={top ? V_LEFT : "#f6f6f6"} right={top ? V_RIGHT : "#ececec"} stroke={top ? V_STROKE : undefined}>
              {top ? (
                <Disc cx={65} cy={65} z={26 + e * 24 + 8} r={14} fill={BRAND} />
              ) : (
                <Plane x={25} y={25} z={26 + e * 24 + 8} w={80} d={80} fill="none" stroke="#dedede" sw={0.8} strokeDasharray="3 4" />
              )}
            </Box>
          </g>
        );
      })}
    </IsoSvg>
  );
}

/** Why section – exposed curve key vs. vault. */
export function IllWhy({ className }: P) {
  return (
    <IsoSvg vb="-130 -85 390 268" className={className}>
      <Box x={0} y={60} w={80} d={80} h={40} top="#fafafa" />
      <g transform="translate(0,-18)">
        <Box x={0} y={60} z={52} w={80} d={80} h={6} top="#fff" opacity={0.95} />
      </g>
      <Disc cx={40} cy={100} z={40} r={14} fill="#e6e6e6" stroke="#bdbdbd" />
      <Line a={[40, 100, 46]} b={[40, 100, 140]} dash="2 4" stroke="#bdbdbd" />
      <Box x={170} y={-20} w={100} d={100} h={64} top="#fff" left={V_LEFT} right={V_RIGHT} stroke={V_STROKE}>
        <Plane x={190} y={0} z={64} w={60} d={60} fill="#f3edff" stroke="#c6b2ff" />
        <Disc cx={220} cy={30} z={64} r={14} fill={BRAND} />
      </Box>
    </IsoSvg>
  );
}
