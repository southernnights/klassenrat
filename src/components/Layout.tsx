import { Link, NavLink, Outlet, useParams } from 'react-router-dom'
import { findeKlasse } from '../data/klassen'
import { IconLogo } from './Icons'

export default function Layout() {
  const { schulhausId, klassenId } = useParams()
  const treffer = findeKlasse(schulhausId, klassenId)
  const basis = treffer && `/${treffer.schulhaus.id}/${treffer.klasse.id}`

  return (
    <div className="app">
      <header className="kopf">
        <div className="kopf-inhalt">
          <Link to="/" className="marke">
            <span className="marke-logo"><IconLogo size={22} /></span>
            <span className="marke-text">Klassenrat</span>
          </Link>
          {treffer && basis && (
            <div className="kopf-rechts">
              <nav className="kopf-nav" aria-label="Hauptnavigation">
                <NavLink to={basis} end className="kopf-nav-link">Protokolle</NavLink>
                <NavLink to={`${basis}/archiv`} className="kopf-nav-link">Archiv</NavLink>
              </nav>
              <span className="klassen-chip">
                <span className="klassen-chip-name">{treffer.klasse.name}</span>
                <span className="klassen-chip-ort">{treffer.schulhaus.name}</span>
              </span>
            </div>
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
