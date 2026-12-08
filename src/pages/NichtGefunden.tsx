import { Link } from 'react-router-dom'

export default function NichtGefunden() {
  return (
    <div className="seite leer">
      <h3>Seite nicht gefunden</h3>
      <p>Diese Seite gibt es nicht (mehr).</p>
      <Link to="/" className="knopf knopf-primaer">Zur Startseite</Link>
    </div>
  )
}
