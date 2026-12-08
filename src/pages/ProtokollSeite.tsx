import { Link, useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import { formatiereDatum, ladeProtokoll } from '../data/protokoll'
import { IconKalender, IconZurueck } from '../components/Icons'
import NichtGefunden from './NichtGefunden'

// Platzhalter: Das eigentliche Protokoll-Formular (Ämter, Themen mit Zeit, Abstimmung, Erledigt)
// wird nach der Vorlage umgesetzt.
export default function ProtokollSeite() {
  const { schulhausId, klassenId, protokollId } = useParams()
  const treffer = findeKlasse(schulhausId, klassenId)
  const protokoll = protokollId ? ladeProtokoll(protokollId) : undefined

  if (!treffer || !protokoll) return <NichtGefunden />

  return (
    <div className="seite">
      <Link to={`/${treffer.schulhaus.id}/${treffer.klasse.id}`} className="zurueck">
        <IconZurueck size={18} /> Zurück zur Übersicht
      </Link>

      <article className="karte protokoll">
        <header className="protokoll-datum">
          <IconKalender size={20} />
          <span>{formatiereDatum(protokoll.datum, true)}</span>
        </header>
        <div className="platzhalter">
          Das Protokoll-Formular wird hier eingebaut, sobald die Vorlage da ist.
        </div>
      </article>
    </div>
  )
}
