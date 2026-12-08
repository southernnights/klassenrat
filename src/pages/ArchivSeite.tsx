import { useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import type { Protokoll } from '../data/protokoll'
import {
  exportiereKlasse,
  formatiereDatum,
  importiereKlasse,
  loescheProtokoll,
  protokolleDerKlasse,
  protokollNummern,
  suchText,
} from '../data/protokoll'
import ProtokollListe from '../components/ProtokollListe'
import { IconArchiv, IconHerunterladen, IconHochladen, IconSuche } from '../components/Icons'
import NichtGefunden from './NichtGefunden'

type Filter = 'alle' | 'offen' | 'abgeschlossen'

const FILTER: { key: Filter; label: string }[] = [
  { key: 'alle', label: 'Alle' },
  { key: 'offen', label: 'Offen' },
  { key: 'abgeschlossen', label: 'Abgeschlossen' },
]

export default function ArchivSeite() {
  const { schulhausId, klassenId } = useParams()
  const treffer = findeKlasse(schulhausId, klassenId)
  const klassenKey = `${schulhausId}/${klassenId}`
  const [protokolle, setProtokolle] = useState(() => protokolleDerKlasse(klassenKey))
  const [suche, setSuche] = useState('')
  const [filter, setFilter] = useState<Filter>('alle')
  const [meldung, setMeldung] = useState<{ art: 'ok' | 'fehler'; text: string } | null>(null)
  const dateiRef = useRef<HTMLInputElement>(null)

  const nummern = useMemo(() => protokollNummern(klassenKey), [klassenKey, protokolle])

  const gefiltert = useMemo(() => {
    const woerter = suche.toLowerCase().split(/\s+/).filter(Boolean)
    return protokolle.filter((p) => {
      if (filter === 'offen' && p.abgeschlossen) return false
      if (filter === 'abgeschlossen' && !p.abgeschlossen) return false
      if (woerter.length === 0) return true
      const text = suchText(p)
      return woerter.every((w) => text.includes(w))
    })
  }, [protokolle, suche, filter])

  // Nach Monat gruppieren (neueste zuerst)
  const gruppen = useMemo(() => {
    const map = new Map<string, Protokoll[]>()
    for (const p of gefiltert) {
      const key = p.datum.slice(0, 7)
      map.set(key, [...(map.get(key) ?? []), p])
    }
    return [...map.entries()].map(([key, liste]) => {
      const [j, m] = key.split('-').map(Number)
      const titel = new Date(j, m - 1, 1).toLocaleDateString('de-CH', { month: 'long', year: 'numeric' })
      return { key, titel, liste }
    })
  }, [gefiltert])

  if (!treffer) return <NichtGefunden />
  const { schulhaus, klasse } = treffer
  const basisPfad = `/${schulhaus.id}/${klasse.id}`

  const anzahl = {
    alle: protokolle.length,
    offen: protokolle.filter((p) => !p.abgeschlossen).length,
    abgeschlossen: protokolle.filter((p) => p.abgeschlossen).length,
  }

  function loeschen(p: Protokoll) {
    if (!window.confirm(`Protokoll vom ${formatiereDatum(p.datum)} wirklich endgültig löschen?`)) return
    loescheProtokoll(p.id)
    setProtokolle(protokolleDerKlasse(klassenKey))
  }

  function herunterladen() {
    const blob = new Blob([exportiereKlasse(klassenKey)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `klassenrat-${schulhaus.id}-${klasse.id}-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function einspielen(datei: File) {
    try {
      const { neu, aktualisiert } = importiereKlasse(klassenKey, await datei.text())
      setProtokolle(protokolleDerKlasse(klassenKey))
      setMeldung({
        art: 'ok',
        text:
          neu + aktualisiert === 0
            ? 'Sicherung eingespielt – alle Protokolle waren schon aktuell.'
            : `Sicherung eingespielt: ${neu} neu, ${aktualisiert} aktualisiert.`,
      })
    } catch (e) {
      setMeldung({ art: 'fehler', text: e instanceof SyntaxError ? 'Die Datei konnte nicht gelesen werden.' : (e as Error).message })
    }
  }

  return (
    <div className="seite">
      <section className="seiten-kopf">
        <div>
          <p className="ueberzeile">Klasse {klasse.name} · {schulhaus.name}</p>
          <h1>Archiv</h1>
          <p className="einleitung">Alle Protokolle der Klasse – durchsuchbar nach Themen, Namen und Beschlüssen.</p>
        </div>
        <div className="knopf-gruppe">
          <button type="button" className="knopf knopf-zweit" onClick={herunterladen} disabled={protokolle.length === 0}>
            <IconHerunterladen size={18} /> Sicherung herunterladen
          </button>
          <button type="button" className="knopf knopf-zweit" onClick={() => dateiRef.current?.click()}>
            <IconHochladen size={18} /> Sicherung einspielen
          </button>
          <input
            ref={dateiRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) einspielen(f)
              e.target.value = ''
            }}
          />
        </div>
      </section>

      {meldung && (
        <div className={`meldung meldung-${meldung.art}`} role="status">
          {meldung.text}
          <button type="button" className="text-knopf" onClick={() => setMeldung(null)}>Schliessen</button>
        </div>
      )}

      <section className="archiv-werkzeuge">
        <label className="suchfeld">
          <IconSuche size={18} />
          <input
            type="search"
            value={suche}
            placeholder="Suchen, z. B. «Wichteln» oder einen Namen"
            aria-label="Protokolle durchsuchen"
            onChange={(e) => setSuche(e.target.value)}
          />
        </label>
        <div className="filter" role="group" aria-label="Filter">
          {FILTER.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`filter-knopf ${filter === f.key ? 'aktiv' : ''}`}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label} <span className="filter-zahl">{anzahl[f.key]}</span>
            </button>
          ))}
        </div>
      </section>

      {gruppen.length === 0 ? (
        <div className="leer">
          <div className="leer-icon"><IconArchiv size={28} /></div>
          {protokolle.length === 0 ? (
            <>
              <h3>Das Archiv ist noch leer</h3>
              <p>Sobald ihr Protokolle erstellt, erscheinen sie hier.</p>
            </>
          ) : (
            <>
              <h3>Nichts gefunden</h3>
              <p>Kein Protokoll passt zu deiner Suche.</p>
            </>
          )}
        </div>
      ) : (
        <div className="archiv-gruppen">
          {gruppen.map((g) => (
            <section key={g.key}>
              <h2 className="abschnitt-titel">
                {g.titel} <span className="filter-zahl">{g.liste.length}</span>
              </h2>
              <ProtokollListe protokolle={g.liste} nummern={nummern} basisPfad={basisPfad} onLoeschen={loeschen} themenZeigen />
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
