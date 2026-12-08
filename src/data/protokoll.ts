// Datenmodell und Speicherung der Protokolle.
// Vorläufig im Browser (localStorage); später austauschbar gegen einen Server.

export const ROLLEN = [
  { key: 'vorsitz', label: 'Vorsitzende/r' },
  { key: 'regelwaechter', label: 'Regelwächter/in' },
  { key: 'zeitwaechter', label: 'Zeitwächter/in' },
  { key: 'protokoll', label: 'Protokollant/in' },
] as const

export type RollenKey = (typeof ROLLEN)[number]['key']

export interface Thema {
  id: string
  titel: string
  notizen: string
  /** Bereits gelaufene Zeit in Sekunden (ohne laufenden Abschnitt) */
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
  themen: Thema[]
  erstellt: number
  geaendert: number
}

const SPEICHER_KEY = 'klassenrat.protokolle.v1'

function ladeAlle(): Protokoll[] {
  try {
    return JSON.parse(localStorage.getItem(SPEICHER_KEY) ?? '[]') as Protokoll[]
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
  const jetzt = Date.now()
  const p: Protokoll = {
    id: neueId(),
    klasse,
    datum: heuteIso(),
    rollen: { vorsitz: '', regelwaechter: '', zeitwaechter: '', protokoll: '' },
    themen: [],
    erstellt: jetzt,
    geaendert: jetzt,
  }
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
