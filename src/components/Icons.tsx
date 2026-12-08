type P = { size?: number }
const base = (size = 20) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export const IconLogo = ({ size }: P) => (
  <svg {...base(size)}><path d="M8 7h8M8 12h8M8 17h5" /><rect x="3" y="3" width="18" height="18" rx="4" /></svg>
)
export const IconPlus = ({ size }: P) => <svg {...base(size)}><path d="M12 5v14M5 12h14" /></svg>
export const IconPfeil = ({ size }: P) => <svg {...base(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const IconZurueck = ({ size }: P) => <svg {...base(size)}><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
export const IconKalender = ({ size }: P) => (
  <svg {...base(size)}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
)
export const IconDokument = ({ size }: P) => (
  <svg {...base(size)}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
)
export const IconSchule = ({ size }: P) => (
  <svg {...base(size)}><path d="M3 10l9-6 9 6M5 10v10h14V10M10 20v-5h4v5" /></svg>
)
export const IconPapierkorb = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
)
export const IconFrage = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" /></svg>
)
export const IconAusrufe = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5h.01" /></svg>
)
export const IconAufgabe = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M8 12h8M13 8.5l3.5 3.5-3.5 3.5" /></svg>
)
export const IconSanduhr = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" /></svg>
)
export const IconDaumenHoch = ({ size }: P) => (
  <svg {...base(size)}><path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2.5 2.2L13 9h5.5a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 17.1 20H7" /></svg>
)
export const IconDaumenRunter = ({ size }: P) => (
  <svg {...base(size)}><path d="M17 13V4h3v9zM17 13l-4 8a2 2 0 0 1-2.5-2.2L11 15H5.5a2 2 0 0 1-2-2.4l1.4-7A2 2 0 0 1 6.9 4H17" /></svg>
)
export const IconHaken = ({ size }: P) => <svg {...base(size)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
export const IconPlay = ({ size }: P) => <svg {...base(size)}><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
export const IconPause = ({ size }: P) => <svg {...base(size)}><path d="M8 5v14M16 5v14" /></svg>
export const IconZuruecksetzen = ({ size }: P) => <svg {...base(size)}><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5" /></svg>
export const IconMinus = ({ size }: P) => <svg {...base(size)}><path d="M5 12h14" /></svg>
export const IconPersonen = ({ size }: P) => (
  <svg {...base(size)}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" /></svg>
)
export const IconStift = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z" /></svg>
)
export const IconDrucker = ({ size }: P) => (
  <svg {...base(size)}><path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="7" y="14" width="10" height="7" rx="1" /></svg>
)
export const IconStern = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
)
export const IconPfeilHoch = ({ size }: P) => <svg {...base(size)}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
export const IconArchiv = ({ size }: P) => (
  <svg {...base(size)}><rect x="3" y="4" width="18" height="5" rx="1.5" /><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4" /></svg>
)
export const IconSuche = ({ size }: P) => <svg {...base(size)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
export const IconHerunterladen = ({ size }: P) => <svg {...base(size)}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
export const IconHochladen = ({ size }: P) => <svg {...base(size)}><path d="M12 15V4M7 9l5-5 5 5M5 20h14" /></svg>
export const IconSchloss = ({ size }: P) => (
  <svg {...base(size)}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
)
export const IconSchlossOffen = ({ size }: P) => (
  <svg {...base(size)}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 7.5-2" /></svg>
)
