# Klassenrat

Webseite für den Klassenrat – aktuell für die Klasse **A1c** im **Schulhaus Weidli**.

## Lokal starten

```bash
npm install
npm run dev
```

## Aufbau

- `src/data/klassen.ts` – Schulhäuser und Klassen. Neue Klasse = neuer Eintrag hier.
- `src/data/protokoll.ts` – Datenmodell der Protokolle (Datum, Ämter, Themen mit Zeit, Abstimmung, Erledigt). Wird vorläufig im Browser gespeichert.
- `src/pages/` – Seiten (Startseite, Klassenübersicht, Protokoll).
- `src/styles.css` – Design (hell/dunkel automatisch).

## Veröffentlichen

Bei jedem Push auf `main` wird die Seite automatisch auf GitHub Pages veröffentlicht
(einmalig unter *Settings → Pages → Source* «GitHub Actions» wählen).
