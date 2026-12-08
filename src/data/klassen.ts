// Alle Schulhäuser und Klassen. Für eine neue Klasse einfach hier einen Eintrag ergänzen.

export interface Klasse {
  /** Wird in der Adresse verwendet, z. B. /weidli/a1c */
  id: string
  name: string
}

export interface Schulhaus {
  id: string
  name: string
  klassen: Klasse[]
}

export const schulhaeuser: Schulhaus[] = [
  {
    id: 'weidli',
    name: 'Schulhaus Weidli',
    klassen: [{ id: 'a1c', name: 'A1c' }],
  },
]

export function findeKlasse(schulhausId?: string, klassenId?: string) {
  const schulhaus = schulhaeuser.find((s) => s.id === schulhausId)
  const klasse = schulhaus?.klassen.find((k) => k.id === klassenId)
  return schulhaus && klasse ? { schulhaus, klasse } : undefined
}

export const alleKlassen = schulhaeuser.flatMap((schulhaus) =>
  schulhaus.klassen.map((klasse) => ({ schulhaus, klasse })),
)
