import type { Thema } from '../data/protokoll'
import { formatiereZeit, themaSekunden } from '../data/protokoll'
import { TextFeld } from './Feld'
import Zaehler from './Zaehler'
import {
  IconAufgabe,
  IconAusrufe,
  IconDaumenHoch,
  IconDaumenRunter,
  IconFrage,
  IconHaken,
  IconPapierkorb,
  IconPause,
  IconPlay,
  IconSanduhr,
  IconZuruecksetzen,
} from './Icons'

export default function ThemaKarte({
  thema,
  nummer,
  jetzt,
  onChange,
  onStartStopp,
  onZeitZuruecksetzen,
  onLoeschen,
  gesperrt = false,
}: {
  thema: Thema
  nummer: number
  jetzt: number
  onChange: (aenderung: Partial<Thema>) => void
  onStartStopp: () => void
  onZeitZuruecksetzen: () => void
  onLoeschen: () => void
  gesperrt?: boolean
}) {
  const laeuft = thema.laeuftSeit !== null
  const sekunden = themaSekunden(thema, jetzt)
  const abgestimmt = thema.ja + thema.nein > 0
  const angenommen = thema.ja > thema.nein

  return (
    <section className={`karte thema ${thema.erledigt ? 'thema-erledigt' : ''}`} aria-label={`Thema ${nummer}`}>
      <div className="thema-haupt">
        <div className="thema-kopfzeile">
          <span className="thema-nummer">Thema {nummer}</span>
          {!gesperrt && (
            <button type="button" className="knopf-icon" title="Thema entfernen" aria-label="Thema entfernen" onClick={onLoeschen}>
              <IconPapierkorb size={17} />
            </button>
          )}
        </div>

        <div className="thema-titelzeile">
          <label className="thema-titel">
            <span className="sr-only">Thema</span>
            <input
              type="text"
              value={thema.titel}
              placeholder="Thema"
              onChange={(e) => onChange({ titel: e.target.value })}
            />
          </label>
          <TextFeld
            label="Eingebracht von"
            wert={thema.eingebrachtVon}
            onChange={(v) => onChange({ eingebrachtVon: v })}
          />
        </div>

        <TextFeld
          label="Anliegen"
          icon={<IconFrage size={17} />}
          mehrzeilig
          wert={thema.anliegen}
          onChange={(v) => onChange({ anliegen: v })}
          platzhalter="Worum geht es?"
        />
        <TextFeld
          label="Lösung"
          icon={<IconAusrufe size={17} />}
          mehrzeilig
          wert={thema.loesung}
          onChange={(v) => onChange({ loesung: v })}
          platzhalter="Was wurde beschlossen?"
        />
        <TextFeld
          label="Aufgaben"
          icon={<IconAufgabe size={17} />}
          mehrzeilig
          wert={thema.aufgaben}
          onChange={(v) => onChange({ aufgaben: v })}
          platzhalter="Wer macht was bis wann?"
        />
      </div>

      <aside className="thema-seite">
        {/* Zeit */}
        <div className={`mini-box mini-zeit ${laeuft ? 'laeuft' : ''}`}>
          <span className="mini-titel"><IconSanduhr size={15} /> Zeit</span>
          <span className="zeit-anzeige" aria-live="off">{formatiereZeit(sekunden)}</span>
          <div className="zeit-knoepfe">
            <button type="button" className={`zeit-start ${laeuft ? 'aktiv' : ''}`} onClick={onStartStopp}>
              {laeuft ? <><IconPause size={14} /> Pause</> : <><IconPlay size={13} /> {sekunden > 0 ? 'Weiter' : 'Start'}</>}
            </button>
            <button
              type="button"
              className="zeit-reset"
              title="Zeit zurücksetzen"
              aria-label="Zeit zurücksetzen"
              disabled={sekunden === 0 && !laeuft}
              onClick={onZeitZuruecksetzen}
            >
              <IconZuruecksetzen size={14} />
            </button>
          </div>
        </div>

        {/* Abstimmung */}
        <div className="mini-box mini-abstimmung">
          <span className="mini-titel">Abstimmung</span>
          <Zaehler label="Ja-Stimmen" variante="ja" icon={<IconDaumenHoch size={16} />} wert={thema.ja} onChange={(ja) => onChange({ ja })} />
          <Zaehler label="Nein-Stimmen" variante="nein" icon={<IconDaumenRunter size={16} />} wert={thema.nein} onChange={(nein) => onChange({ nein })} />
          {abgestimmt && (
            <span className={`ergebnis ${angenommen ? 'ergebnis-ja' : 'ergebnis-nein'}`}>
              {thema.ja === thema.nein ? 'Unentschieden' : angenommen ? 'Angenommen' : 'Abgelehnt'}
            </span>
          )}
        </div>

        {/* Erledigt */}
        <label className={`mini-box mini-erledigt ${thema.erledigt ? 'ist-erledigt' : ''}`}>
          <span className="mini-titel">Erledigt?</span>
          <input
            type="checkbox"
            className="sr-only"
            checked={thema.erledigt}
            onChange={(e) => onChange({ erledigt: e.target.checked })}
          />
          <span className="haken-box" aria-hidden="true"><IconHaken size={22} /></span>
        </label>
      </aside>
    </section>
  )
}
