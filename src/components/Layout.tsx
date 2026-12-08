import { Link, Outlet, useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import { IconLogo } from './Icons'

export default function Layout() {
  const { schulhausId, klassenId } = useParams()
  const treffer = findeKlasse(schulhausId, klassenId)

  return (
    <div className="app">
      <header className="kopf">
        <div className="kopf-inhalt">
          <Link to="/" className="marke">
            <span className="marke-logo"><IconLogo size={22} /></span>
            <span className="marke-text">Klassenrat</span>
          </Link>
          {treffer && (
            <Link to={`/${treffer.schulhaus.id}/${treffer.klasse.id}`} className="klassen-chip">
              <span className="klassen-chip-name">{treffer.klasse.name}</span>
              <span className="klassen-chip-ort">{treffer.schulhaus.name}</span>
            </Link>
          )}
        </div>
      </header>
      <main className="inhalt">
        <Outlet />
      </main>
      <footer className="fuss">Klassenrat · {new Date().getFullYear()}</footer>
    </div>
  )
}
