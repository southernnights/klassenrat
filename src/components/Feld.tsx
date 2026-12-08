import type { ReactNode } from 'react'

/** Beschriftetes, mitwachsendes Textfeld (wie die Linien auf dem Papier-Protokoll). */
export function TextFeld({
  label,
  icon,
  wert,
  onChange,
  platzhalter,
  mehrzeilig = false,
}: {
  label: string
  icon?: ReactNode
  wert: string
  onChange: (wert: string) => void
  platzhalter?: string
  mehrzeilig?: boolean
}) {
  return (
    <label className={`feld ${mehrzeilig ? 'feld-mehrzeilig' : ''}`}>
      <span className="feld-label">
        {icon}
        {label}
      </span>
      {mehrzeilig ? (
        <textarea value={wert} placeholder={platzhalter} rows={2} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type="text" value={wert} placeholder={platzhalter} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  )
}
