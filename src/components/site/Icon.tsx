const PATHS = {
  budget: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v9l7.5 4.5" />
    </>
  ),
  checklist: <path d="M4 7l2 2 3.5-4M4 16l2 2 3.5-4M13 7h7M13 16h7" />,
  wallet: (
    <>
      <path d="M4 7a2 2 0 0 1 2-2h11v4" />
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <circle cx="16.5" cy="13.5" r="1.2" />
    </>
  ),
  envelope: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  card: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3.5" />
    </>
  ),
  banner: (
    <>
      <rect x="2.5" y="6" width="19" height="11" rx="1" />
      <path d="M6 6V3M18 6V3M6 17v4M18 17v4M7 11.5h10" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="5.5" width="13" height="13" rx="2" />
      <path d="M16 10.5l5-2.5v8l-5-2.5" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
    </>
  ),
  wedding: (
    <>
      <circle cx="9" cy="15" r="5" />
      <circle cx="15" cy="15" r="5" />
      <path d="M9 3.5l1.6 2L9 8 7.4 5.5z" />
    </>
  ),
  baptism: <path d="M12 3c4 5 6.5 8.2 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 11.200 8 8 12 3z" />,
  birthday: (
    <>
      <path d="M4 20.5h16M5.5 20.5v-7.500h13v7.500M5.5 17c2 1.800 4 1.800 6.500 0s4.500 1.800 6.500 0M12 13V9.500M12 7.800c-1.200-1.200 0-2.300 0-3.600 1.200 1.200 1.200 2.400 0 3.600z" />
    </>
  ),
  debut: <path d="M4 18.5h16l1.200-9.500-5.200 4.200L12 6 8 13.200 2.800 9z" />,
  kids: (
    <>
      <ellipse cx="12" cy="9" rx="5.500" ry="6.200" />
      <path d="M12 15.200l-1.300 2h2.600zM12 17.200c0 2.200-2.500 2.200-2.500 4.300" />
    </>
  ),
  anniversary: <path d="M12 20.500s-7.500-4.600-7.500-10.500A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.900-7.500 10.500-7.500 10.500z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  plus: <path d="M12 5v14M5 12h14" />,
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name]}
    </svg>
  );
}
