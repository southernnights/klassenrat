import { Link } from 'react-router-dom'
import type { Protokoll } from '../data/protokoll'
import { formatiereDatum, ROLLEN } from '../data/protokoll'
import { IconKalender, IconPapierkorb, IconSchloss } from './Icons'

/** Liste von Protokollen, wie sie auf der Klassenseite und im Archiv erscheint. */
export default function ProtokollListe({
  protokolle,
  nummern,
  basisPfad,
  onLoeschen,
  themenZeigen = false,
}: {
  protokolle: Protokoll[]
  nummern: Map<string, number>
  basisPfad: string
  onLoeschen?: (p: Protokoll) => void
  themenZeigen?: boolean
}) {
  return (
    <ul className="liste">
      {protokolle.map((p) => {
        const vorsitz = p.rollen.vorsitz.trim()
        const erledigt = p.themen.filter((t) => t.erledigt).length
        const titel = p.themen.map((t) => t.titel.trim()).filter(Boolean)
        return (
          <li key={p.id} className="liste-eintrag">
            <Link to={`${basisPfad}/protokoll/${p.id}`} className="liste-link">
              <span className={`liste-icon ${p.abgeschlossen ? 'liste-icon-archiv' : ''}`}>
                {p.abgeschlossen ? <IconSchloss size={19} /> : <IconKalender size={20} />}
              </span>
              <span className="liste-text">
                <span className="liste-titelzeile">
                  <strong>{formatiereDatum(p.datum, true)}</strong>
                  <span className="nr-marke">Nr. {nummern.get(p.id)}</span>
                  {p.abgeschlossen ? (
                    <span className="status status-ab">Abgeschlossen</span>
                  ) : (
                    <span className="status status-offen">In Bearbeitung</span>
                  )}
                </span>
                <span className="gedaempft">
                  {p.themen.length === 1 ? '1 Thema' : `${p.themen.length} Themen`}
                  {p.themen.length > 0 && ` · ${erledigt} erledigt`}
                  {vorsitz && ` · ${ROLLEN[0].label}: ${vorsitz}`}
                </span>
                {themenZeigen && titel.length > 0 && (
                  <span className="themen-chips">
                    {titel.map((t, i) => (
                      <span key={i} className="chip">{t}</span>
                    ))}
                  </span>
                )}
              </span>
            </Link>
            {onLoeschen && (
              <button
                className="knopf-icon"
                aria-label="Protokoll löschen"
                title="Löschen"
                onClick={() => onLoeschen(p)}
              >
                <IconPapierkorb size={18} />
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
