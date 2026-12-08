import type { ReactNode } from 'react'
import { IconMinus, IconPlus } from './Icons'

/** Zahl eintippen oder mit − / + anpassen. */
export default function Zaehler({
  label,
  icon,
  wert,
  onChange,
  variante,
}: {
  label: string
  icon: ReactNode
  wert: number
  onChange: (wert: number) => void
  variante: 'ja' | 'nein'
}) {
  const setze = (n: number) => onChange(Math.max(0, Math.min(999, Math.round(n) || 0)))
  return (
    <div className={`zaehler zaehler-${variante}`}>
      <span className="zaehler-icon" title={label}>{icon}</span>
      <button type="button" className="zaehler-knopf" aria-label={`${label}: eine weniger`} onClick={() => setze(wert - 1)}>
        <IconMinus size={14} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        aria-label={label}
        value={wert}
        onFocus={(e) => e.target.select()}
        onChange={(e) => setze(Number(e.target.value))}
      />
      <button type="button" className="zaehler-knopf" aria-label={`${label}: eine mehr`} onClick={() => setze(wert + 1)}>
        <IconPlus size={14} />
      </button>
    </div>
  )
}
