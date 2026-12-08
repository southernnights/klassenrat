import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import { erstelleProtokoll, formatiereDatum, loescheProtokoll, protokolleDerKlasse, ROLLEN } from '../data/protokoll'
import { IconDokument, IconKalender, IconPapierkorb, IconPlus } from '../components/Icons'
import NichtGefunden from './NichtGefunden'

export default function KlassenSeite() {
  const { schulhausId, klassenId } = useParams()
  const navigate = useNavigate()
  const treffer = findeKlasse(schulhausId, klassenId)
  const klassenKey = `${schulhausId}/${klassenId}`
  const [protokolle, setProtokolle] = useState(() => protokolleDerKlasse(klassenKey))

  if (!treffer) return <NichtGefunden />
  const { schulhaus, klasse } = treffer

  function neuesProtokoll() {
    const p = erstelleProtokoll(klassenKey)
    navigate(`/${schulhaus.id}/${klasse.id}/protokoll/${p.id}`)
  }

  function loeschen(id: string, datum: string) {
    if (!window.confirm(`Protokoll vom ${formatiereDatum(datum)} wirklich löschen?`)) return
    loescheProtokoll(id)
    setProtokolle(protokolleDerKlasse(klassenKey))
  }

  return (
    <div className="seite">
      <section className="seiten-kopf">
        <div>
          <p className="ueberzeile">{schulhaus.name}</p>
          <h1>Klasse {klasse.name}</h1>
        </div>
        <button className="knopf knopf-primaer" onClick={neuesProtokoll}>
          <IconPlus size={18} /> Neues Protokoll
        </button>
      </section>

      <section>
        <h2 className="abschnitt-titel">Protokolle</h2>
        {protokolle.length === 0 ? (
          <div className="leer">
            <div className="leer-icon"><IconDokument size={28} /></div>
            <h3>Noch keine Protokolle</h3>
            <p>Startet eure erste Sitzung mit «Neues Protokoll».</p>
          </div>
        ) : (
          <ul className="liste">
            {protokolle.map((p) => {
              const vorsitz = p.rollen.vorsitz.trim()
              const erledigt = p.themen.filter((t) => t.erledigt).length
              return (
                <li key={p.id} className="liste-eintrag">
                  <Link to={`/${schulhaus.id}/${klasse.id}/protokoll/${p.id}`} className="liste-link">
                    <span className="liste-icon"><IconKalender size={20} /></span>
                    <span className="liste-text">
                      <strong>{formatiereDatum(p.datum, true)}</strong>
                      <span className="gedaempft">
                        {p.themen.length === 1 ? '1 Thema' : `${p.themen.length} Themen`}
                        {p.themen.length > 0 && ` · ${erledigt} erledigt`}
                        {vorsitz && ` · ${ROLLEN[0].label}: ${vorsitz}`}
                      </span>
                    </span>
                  </Link>
                  <button
                    className="knopf-icon"
                    aria-label="Protokoll löschen"
                    title="Löschen"
                    onClick={() => loeschen(p.id, p.datum)}
                  >
                    <IconPapierkorb size={18} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
