import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import type { Protokoll } from '../data/protokoll'
import { erstelleProtokoll, formatiereDatum, loescheProtokoll, protokolleDerKlasse, protokollNummern } from '../data/protokoll'
import ProtokollListe from '../components/ProtokollListe'
import { IconArchiv, IconDokument, IconPfeil, IconPlus } from '../components/Icons'
import NichtGefunden from './NichtGefunden'

const ZULETZT_ANZAHL = 3

export default function KlassenSeite() {
  const { schulhausId, klassenId } = useParams()
  const navigate = useNavigate()
  const treffer = findeKlasse(schulhausId, klassenId)
  const klassenKey = `${schulhausId}/${klassenId}`
  const [protokolle, setProtokolle] = useState(() => protokolleDerKlasse(klassenKey))
  const nummern = useMemo(() => protokollNummern(klassenKey), [klassenKey, protokolle])

  if (!treffer) return <NichtGefunden />
  const { schulhaus, klasse } = treffer
  const basisPfad = `/${schulhaus.id}/${klasse.id}`

  const offen = protokolle.filter((p) => !p.abgeschlossen)
  const abgeschlossen = protokolle.filter((p) => p.abgeschlossen)

  function neuesProtokoll() {
    const p = erstelleProtokoll(klassenKey)
    navigate(`${basisPfad}/protokoll/${p.id}`)
  }

  function loeschen(p: Protokoll) {
    if (!window.confirm(`Protokoll vom ${formatiereDatum(p.datum)} wirklich löschen?`)) return
    loescheProtokoll(p.id)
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
        <h2 className="abschnitt-titel">In Bearbeitung</h2>
        {offen.length === 0 ? (
          <div className="leer leer-klein">
            <div className="leer-icon"><IconDokument size={26} /></div>
            <h3>Kein offenes Protokoll</h3>
            <p>Startet eure nächste Sitzung mit «Neues Protokoll».</p>
          </div>
        ) : (
          <ProtokollListe protokolle={offen} nummern={nummern} basisPfad={basisPfad} onLoeschen={loeschen} />
        )}
      </section>

      {abgeschlossen.length > 0 && (
        <section>
          <h2 className="abschnitt-titel">Zuletzt abgeschlossen</h2>
          <ProtokollListe protokolle={abgeschlossen.slice(0, ZULETZT_ANZAHL)} nummern={nummern} basisPfad={basisPfad} />
        </section>
      )}

      <Link to={`${basisPfad}/archiv`} className="karte karte-link archiv-karte">
        <span className="liste-icon"><IconArchiv size={22} /></span>
        <span className="liste-text">
          <strong>Archiv</strong>
          <span className="gedaempft">
            {protokolle.length === 0
              ? 'Noch keine Protokolle'
              : `Alle ${protokolle.length} Protokolle durchsuchen · Sicherung herunterladen`}
          </span>
        </span>
        <IconPfeil />
      </Link>
    </div>
  )
}
