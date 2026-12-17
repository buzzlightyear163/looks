// Stroke icons drawn on a 24px grid (same set and geometry as the reference)
const paths = {
  x: <path d="M3 3h5.5L21 21h-5.5Z M3 21l7.65-8.7M13.3 9.25 19 3" />,
  plus: <path d="M12 4v16M4 12h16" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  prev: <path d="m15 6-6 6 6 6" />,
  next: <path d="m9 6 6 6-6 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M3 8h18M3 16h18" />,
  bookmark: <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z" />,
  heart: <path d="M20.8 5.7c-2.2-2.2-5.7-2.2-7.9 0l-.9.9-.9-.9a5.6 5.6 0 0 0-7.9 7.9L12 22l8.8-8.4a5.6 5.6 0 0 0 0-7.9Z" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />,
  share: <path d="M8 8H5q-2 0-2 2v10q0 1 2 1h14q2 0 2-2v-9q0-2-2-2h-3M12 14V2m-5 5 5-5 5 5" />,
  shuffle: (
    <path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2.2 0 3.5-1.8 5-3.6M14 9c1.3-2 2.8-3 4-3h3m-3-3 3 3-3 3" />
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  list: <path d="M4 6h16M4 12h16M4 18h16" />,
  pause: <path d="M9 6v12m6-12v12" strokeWidth="3" />,
  play: <path d="m7 5 11 7-11 7Z" fill="currentColor" />,
  check: <path d="M4 12l5 5L20 6" />,
  find: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M15 5V4q0-1-1-1H4Q3 3 3 4v10q0 1 1 1h1" />
    </>
  ),
  box: <path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12L3 7m9 5 9-5" />,
  upload: <path d="M12 16V3m-5 5 5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />,
  wallet: (
    <>
      <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      <path d="M21 8h-6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h6Z" />
    </>
  ),
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {paths[name]}
    </svg>
  )
}
