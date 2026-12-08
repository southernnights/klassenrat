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
