import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import type { Protokoll, Thema } from '../data/protokoll'
import { formatiereDatum, ladeProtokoll, neuesThema, protokollNummer, ROLLEN, speichereProtokoll } from '../data/protokoll'
import ThemaKarte from '../components/ThemaKarte'
import Unterschrift from '../components/Unterschrift'
import { TextFeld } from '../components/Feld'
import {
  IconArchiv,
  IconDrucker,
  IconFrage,
  IconHaken,
  IconPersonen,
  IconPlus,
  IconSchloss,
  IconSchlossOffen,
  IconStern,
  IconStift,
  IconZurueck,
} from '../components/Icons'
import NichtGefunden from './NichtGefunden'

export default function ProtokollSeite() {
  const { schulhausId, klassenId, protokollId } = useParams()
  const treffer = findeKlasse(schulhausId, klassenId)
  const [protokoll, setProtokoll] = useState<Protokoll | undefined>(() =>
    protokollId ? ladeProtokoll(protokollId) : undefined,
  )
  const [nummer] = useState(() => (protokoll ? protokollNummer(protokoll) : 0))
  const [jetzt, setJetzt] = useState(Date.now())

  const uhrLaeuft = protokoll?.themen.some((t) => t.laeuftSeit !== null) ?? false

  // Anzeige jede Sekunde auffrischen, solange eine Uhr läuft
  useEffect(() => {
    if (!uhrLaeuft) return
    const id = setInterval(() => setJetzt(Date.now()), 250)
    return () => clearInterval(id)
  }, [uhrLaeuft])

  // Automatisch speichern
  useEffect(() => {
    if (protokoll) speichereProtokoll(protokoll)
  }, [protokoll])

  if (!treffer || !protokoll) return <NichtGefunden />

  const aendern = (fn: (p: Protokoll) => Protokoll) => setProtokoll((p) => (p ? fn(p) : p))
  const setze = <K extends keyof Protokoll>(key: K, wert: Protokoll[K]) => aendern((p) => ({ ...p, [key]: wert }))
  const themaAendern = (id: string, fn: (t: Thema) => Thema) =>
    aendern((p) => ({ ...p, themen: p.themen.map((t) => (t.id === id ? fn(t) : t)) }))

  function stoppe(t: Thema, zeit: number): Thema {
    return t.laeuftSeit === null ? t : { ...t, zeitSekunden: t.zeitSekunden + (zeit - t.laeuftSeit) / 1000, laeuftSeit: null }
  }

  // Es läuft immer nur eine Uhr: Starten eines Themas pausiert alle anderen.
  function startStopp(id: string) {
    const zeit = Date.now()
    setJetzt(zeit)
    aendern((p) => ({
      ...p,
      themen: p.themen.map((t) => {
        if (t.id !== id) return stoppe(t, zeit)
        return t.laeuftSeit === null ? { ...t, laeuftSeit: zeit } : stoppe(t, zeit)
      }),
    }))
  }

  function themaLoeschen(t: Thema, nr: number) {
    const leer = !t.titel && !t.anliegen && !t.loesung && !t.aufgaben && !t.eingebrachtVon
    if (!leer && !window.confirm(`Thema ${nr}${t.titel ? ` «${t.titel}»` : ''} wirklich entfernen?`)) return
    aendern((p) => ({ ...p, themen: p.themen.filter((x) => x.id !== t.id) }))
  }

  const erledigt = protokoll.themen.filter((t) => t.erledigt).length
  const gesperrt = protokoll.abgeschlossen !== null

  function abschliessen() {
    if (!window.confirm('Protokoll abschliessen und ins Archiv legen? Es kann danach nur noch gelesen werden (wieder öffnen ist möglich).')) return
    const zeit = Date.now()
    aendern((p) => ({ ...p, abgeschlossen: zeit, themen: p.themen.map((t) => stoppe(t, zeit)) }))
  }

  function wiederOeffnen() {
    aendern((p) => ({ ...p, abgeschlossen: null }))
  }

  return (
    <div className="seite protokoll-seite">
      <div className="werkzeugleiste">
        <Link to={`/${treffer.schulhaus.id}/${treffer.klasse.id}`} className="zurueck">
          <IconZurueck size={18} /> Zurück zur Übersicht
        </Link>
        <div className="werkzeugleiste-rechts">
          {!gesperrt && <span className="gespeichert"><IconHaken size={16} /> Automatisch gespeichert</span>}
          <button type="button" className="knopf knopf-zweit" onClick={() => window.print()}>
            <IconDrucker size={18} /> Drucken
          </button>
          {!gesperrt && (
            <button type="button" className="knopf knopf-primaer" onClick={abschliessen}>
              <IconArchiv size={18} /> Abschliessen
            </button>
          )}
        </div>
      </div>

      {/* Kopf mit unveränderlichem Datum */}
      <header className="protokoll-kopf">
        <div>
          <p className="ueberzeile">Klasse {treffer.klasse.name} · {treffer.schulhaus.name}</p>
          <h1>Klassenrats-Protokoll</h1>
          <p className="protokoll-datum-text">vom {formatiereDatum(protokoll.datum, true)}</p>
        </div>
        <div className="protokoll-nummer">
          <span>Protokoll</span>
          Nr. {nummer}
        </div>
      </header>

      {gesperrt && (
        <div className="archiv-banner" role="status">
          <IconSchloss size={20} />
          <span>
            <strong>Abgeschlossen</strong> am {new Date(protokoll.abgeschlossen!).toLocaleDateString('de-CH')} – dieses
            Protokoll liegt im Archiv und kann nur gelesen werden.
          </span>
          <button type="button" className="knopf knopf-zweit" onClick={wiederOeffnen}>
            <IconSchlossOffen size={18} /> Wieder bearbeiten
          </button>
        </div>
      )}

      <fieldset className="protokoll-formular" disabled={gesperrt}>
      {/* Ämter */}
      <section className="karte aemter" aria-label="Ämter">
        <h2 className="karten-titel"><IconPersonen size={18} /> Ämter</h2>
        <div className="aemter-raster">
          {ROLLEN.map((r) => (
            <TextFeld
              key={r.key}
              label={r.label}
              wert={protokoll.rollen[r.key]}
              onChange={(v) => setze('rollen', { ...protokoll.rollen, [r.key]: v })}
              platzhalter="Name"
            />
          ))}
          {protokoll.weitereAemter.map((a, i) => (
            <div key={i} className="feld feld-frei">
              <input
                type="text"
                className="feld-label-eingabe"
                value={a.amt}
                placeholder="Weiteres Amt"
                aria-label={`Weiteres Amt ${i + 1}`}
                onChange={(e) =>
                  setze('weitereAemter', protokoll.weitereAemter.map((x, j) => (j === i ? { ...x, amt: e.target.value } : x)))
                }
              />
              <input
                type="text"
                value={a.name}
                placeholder="Name"
                aria-label={`Name für weiteres Amt ${i + 1}`}
                onChange={(e) =>
                  setze('weitereAemter', protokoll.weitereAemter.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))
                }
              />
            </div>
          ))}
        </div>
        <TextFeld
          label="Wer fehlt heute?"
          icon={<IconFrage size={17} />}
          wert={protokoll.fehlt}
          onChange={(v) => setze('fehlt', v)}
          platzhalter="Namen, durch Komma getrennt"
        />
      </section>

      {/* Themen */}
      <div className="themen-kopf">
        <h2 className="abschnitt-titel">Themen</h2>
        {protokoll.themen.length > 0 && (
          <span className="gedaempft">{erledigt} von {protokoll.themen.length} erledigt</span>
        )}
      </div>
      <div className="themen">
        {protokoll.themen.map((t, i) => (
          <ThemaKarte
            key={t.id}
            thema={t}
            nummer={i + 1}
            jetzt={jetzt}
            onChange={(a) => themaAendern(t.id, (x) => ({ ...x, ...a }))}
            onStartStopp={() => startStopp(t.id)}
            onZeitZuruecksetzen={() => themaAendern(t.id, (x) => ({ ...x, zeitSekunden: 0, laeuftSeit: null }))}
            onLoeschen={() => themaLoeschen(t, i + 1)}
            gesperrt={gesperrt}
          />
        ))}
        {!gesperrt && (
          <button
            type="button"
            className="thema-hinzufuegen"
            onClick={() => aendern((p) => ({ ...p, themen: [...p.themen, neuesThema()] }))}
          >
            <IconPlus size={18} /> Thema hinzufügen
          </button>
        )}
      </div>

      {/* Reflexion */}
      <section className="karte reflexion" aria-label="Reflexion">
        <h2 className="karten-titel"><IconStern size={18} /> Reflexion: Wie war der Klassenrat heute?</h2>
        <div className="zwei-spalten">
          <TextFeld label="Das war gut" mehrzeilig wert={protokoll.reflexionGut} onChange={(v) => setze('reflexionGut', v)} />
          <TextFeld label="Das könnte besser werden" mehrzeilig wert={protokoll.reflexionBesser} onChange={(v) => setze('reflexionBesser', v)} />
        </div>
      </section>

      {/* Unterschriften */}
      <section className="karte" aria-label="Unterschriften">
        <h2 className="karten-titel"><IconStift size={18} /> Unterschriften</h2>
        <div className="zwei-spalten">
          <Unterschrift
            label={`Unterschrift Protokollant${protokoll.rollen.protokoll ? ` (${protokoll.rollen.protokoll})` : ''}`}
            wert={protokoll.unterschriftProtokoll}
            onChange={(v) => setze('unterschriftProtokoll', v)}
            gesperrt={gesperrt}
          />
          <Unterschrift
            label="Unterschrift Lehrperson"
            wert={protokoll.unterschriftLehrperson}
            onChange={(v) => setze('unterschriftLehrperson', v)}
            gesperrt={gesperrt}
          />
        </div>
      </section>
      </fieldset>
    </div>
  )
}
