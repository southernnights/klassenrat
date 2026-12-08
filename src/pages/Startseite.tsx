import { Link } from 'react-router-dom'
import { alleKlassen } from '../data/klassen'
import { protokolleDerKlasse } from '../data/protokoll'
import { IconPfeil, IconSchule } from '../components/Icons'

export default function Startseite() {
  return (
    <div className="seite">
      <section className="held">
        <p className="ueberzeile">Willkommen</p>
        <h1>Klassenrat</h1>
        <p className="einleitung">
          Hier führt ihr eure Klassenrats-Sitzungen: Ämter verteilen, Themen besprechen, abstimmen
          und alles sauber protokollieren.
        </p>
      </section>

      <section>
        <h2 className="abschnitt-titel">Klasse wählen</h2>
        <div className="raster">
          {alleKlassen.map(({ schulhaus, klasse }) => {
            const anzahl = protokolleDerKlasse(`${schulhaus.id}/${klasse.id}`).length
            return (
              <Link key={`${schulhaus.id}/${klasse.id}`} to={`/${schulhaus.id}/${klasse.id}`} className="karte karte-link">
                <div className="karte-kopf">
                  <span className="klassen-kuerzel">{klasse.name}</span>
                  <IconPfeil />
                </div>
                <div className="karte-meta">
                  <IconSchule size={16} /> {schulhaus.name}
                </div>
                <div className="karte-fuss">
                  {anzahl === 0 ? 'Noch keine Protokolle' : anzahl === 1 ? '1 Protokoll' : `${anzahl} Protokolle`}
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
