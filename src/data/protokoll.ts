// Datenmodell und Speicherung der Protokolle.
// Vorläufig im Browser (localStorage); später austauschbar gegen einen Server.

export const ROLLEN = [
  { key: 'vorsitz', label: 'Vorsitzender' },
  { key: 'regelwaechter', label: 'Regelwächter' },
  { key: 'zeitwaechter', label: 'Zeitwächter' },
  { key: 'protokoll', label: 'Protokollant' },
] as const

export type RollenKey = (typeof ROLLEN)[number]['key']

export interface Thema {
  id: string
  titel: string
  eingebrachtVon: string
  anliegen: string
  loesung: string
  aufgaben: string
  /** Bereits gelaufene Zeit in Sekunden, ohne den laufenden Abschnitt (kann Kommastellen haben) */
  zeitSekunden: number
  /** Zeitpunkt (ms), seit dem die Uhr läuft; null = gestoppt */
  laeuftSeit: number | null
  ja: number
  nein: number
  erledigt: boolean
}

export interface Protokoll {
  id: string
  klasse: string // "<schulhaus>/<klasse>"
  /** Sitzungsdatum (ISO, JJJJ-MM-TT); wird beim Erstellen gesetzt und nicht mehr geändert */
  datum: string
  rollen: Record<RollenKey, string>
  /** Zusätzliche, frei benennbare Ämter */
  weitereAemter: { amt: string; name: string }[]
  fehlt: string
  themen: Thema[]
  reflexionGut: string
  reflexionBesser: string
  /** Unterschriften als PNG-Data-URL (leer = nicht unterschrieben) */
  unterschriftProtokoll: string
  unterschriftLehrperson: string
  /** Zeitpunkt (ms), an dem das Protokoll abgeschlossen und archiviert wurde; null = in Bearbeitung */
  abgeschlossen: number | null
  erstellt: number
  geaendert: number
}

const SPEICHER_KEY = 'klassenrat.protokolle.v1'

export function neuesThema(): Thema {
  return {
    id: neueId(),
    titel: '',
    eingebrachtVon: '',
    anliegen: '',
    loesung: '',
    aufgaben: '',
    zeitSekunden: 0,
    laeuftSeit: null,
    ja: 0,
    nein: 0,
    erledigt: false,
  }
}

function leeresProtokoll(klasse: string): Protokoll {
  const jetzt = Date.now()
  return {
    id: neueId(),
    klasse,
    datum: heuteIso(),
    rollen: { vorsitz: '', regelwaechter: '', zeitwaechter: '', protokoll: '' },
    weitereAemter: [
      { amt: '', name: '' },
      { amt: '', name: '' },
    ],
    fehlt: '',
    themen: [neuesThema()],
    reflexionGut: '',
    reflexionBesser: '',
    unterschriftProtokoll: '',
    unterschriftLehrperson: '',
    abgeschlossen: null,
    erstellt: jetzt,
    geaendert: jetzt,
  }
}

/** Ergänzt fehlende Felder (z. B. bei Protokollen aus älteren Versionen). */
function vervollstaendige(p: Partial<Protokoll> & { id: string; klasse: string }): Protokoll {
  const basis = leeresProtokoll(p.klasse)
  return {
    ...basis,
    ...p,
    rollen: { ...basis.rollen, ...p.rollen },
    themen: (p.themen ?? []).map((t) => ({ ...neuesThema(), ...t })),
  }
}

function ladeAlle(): Protokoll[] {
  try {
    const roh = JSON.parse(localStorage.getItem(SPEICHER_KEY) ?? '[]') as Protokoll[]
    return roh.map(vervollstaendige)
  } catch {
    return []
  }
}

function speichereAlle(protokolle: Protokoll[]) {
  localStorage.setItem(SPEICHER_KEY, JSON.stringify(protokolle))
}

export function neueId() {
  return crypto.randomUUID()
}

export function protokolleDerKlasse(klasse: string): Protokoll[] {
  return ladeAlle()
    .filter((p) => p.klasse === klasse)
    .sort((a, b) => b.datum.localeCompare(a.datum) || b.erstellt - a.erstellt)
}

export function ladeProtokoll(id: string): Protokoll | undefined {
  return ladeAlle().find((p) => p.id === id)
}

export function erstelleProtokoll(klasse: string): Protokoll {
  const p = leeresProtokoll(klasse)
  speichereAlle([...ladeAlle(), p])
  return p
}

export function speichereProtokoll(p: Protokoll) {
  const alle = ladeAlle()
  const aktualisiert = { ...p, geaendert: Date.now() }
  const i = alle.findIndex((x) => x.id === p.id)
  if (i >= 0) alle[i] = aktualisiert
  else alle.push(aktualisiert)
  speichereAlle(alle)
}

/** Laufende Nummern aller Protokolle einer Klasse (ältestes = 1). */
export function protokollNummern(klasse: string): Map<string, number> {
  const sortiert = ladeAlle()
    .filter((x) => x.klasse === klasse)
    .sort((a, b) => a.datum.localeCompare(b.datum) || a.erstellt - b.erstellt)
  return new Map(sortiert.map((p, i) => [p.id, i + 1]))
}

/** Gesamter Text eines Protokolls, für die Suche im Archiv. */
export function suchText(p: Protokoll): string {
  return [
    formatiereDatum(p.datum, true),
    formatiereDatum(p.datum),
    ...Object.values(p.rollen),
    ...p.weitereAemter.flatMap((a) => [a.amt, a.name]),
    p.fehlt,
    ...p.themen.flatMap((t) => [t.titel, t.eingebrachtVon, t.anliegen, t.loesung, t.aufgaben]),
    p.reflexionGut,
    p.reflexionBesser,
  ]
    .join(' \n ')
    .toLowerCase()
}

/** Alle Protokolle einer Klasse als Sicherungsdatei (JSON). */
export function exportiereKlasse(klasse: string): string {
  return JSON.stringify(
    { format: 'klassenrat-sicherung', version: 1, klasse, exportiert: new Date().toISOString(), protokolle: protokolleDerKlasse(klasse) },
    null,
    2,
  )
}

/**
 * Spielt eine Sicherungsdatei ein. Vorhandene Protokolle werden nur überschrieben,
 * wenn die Version in der Datei neuer ist. Gibt die Anzahl neuer bzw. aktualisierter Protokolle zurück.
 */
export function importiereKlasse(klasse: string, json: string): { neu: number; aktualisiert: number } {
  const daten = JSON.parse(json)
  if (daten?.format !== 'klassenrat-sicherung' || !Array.isArray(daten.protokolle)) {
    throw new Error('Das ist keine gültige Klassenrat-Sicherung.')
  }
  if (daten.klasse !== klasse) {
    throw new Error(`Diese Sicherung gehört zu einer anderen Klasse (${daten.klasse}).`)
  }
  const alle = ladeAlle()
  let neu = 0
  let aktualisiert = 0
  for (const roh of daten.protokolle) {
    if (!roh?.id) continue
    const p = vervollstaendige({ ...roh, klasse })
    const i = alle.findIndex((x) => x.id === p.id)
    if (i < 0) {
      alle.push(p)
      neu++
    } else if (p.geaendert > alle[i].geaendert) {
      alle[i] = p
      aktualisiert++
    }
  }
  speichereAlle(alle)
  return { neu, aktualisiert }
}

/** Laufende Nummer des Protokolls innerhalb der Klasse (ältestes = 1). */
export function protokollNummer(p: Protokoll): number {
  const alle = ladeAlle()
    .filter((x) => x.klasse === p.klasse)
    .sort((a, b) => a.datum.localeCompare(b.datum) || a.erstellt - b.erstellt)
  return alle.findIndex((x) => x.id === p.id) + 1
}

/** Gesamtzeit eines Themas in Sekunden, inkl. laufender Uhr. */
export function themaSekunden(t: Thema, jetzt = Date.now()): number {
  return Math.floor(t.zeitSekunden + (t.laeuftSeit ? (jetzt - t.laeuftSeit) / 1000 : 0))
}

export function formatiereZeit(sekunden: number) {
  const m = Math.floor(sekunden / 60)
  const s = sekunden % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function loescheProtokoll(id: string) {
  speichereAlle(ladeAlle().filter((p) => p.id !== id))
}

function heuteIso() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function formatiereDatum(iso: string, lang = false) {
  const [j, m, t] = iso.split('-').map(Number)
  return new Date(j, m - 1, t).toLocaleDateString('de-CH', {
    weekday: lang ? 'long' : undefined,
    day: lang ? 'numeric' : '2-digit',
    month: lang ? 'long' : '2-digit',
    year: 'numeric',
  })
}
