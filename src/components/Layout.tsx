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
          <Link to={basis ?? '/'} className="marke">
            <span className="marke-logo"><IconLogo size={18} /></span>
            <span className="marke-text">
              <span className="marke-name">Klassenrat</span>
              {treffer && (
                <span className="marke-zusatz">Klasse {treffer.klasse.name} · {treffer.schulhaus.name}</span>
              )}
            </span>
          </Link>
          {basis && (
            <nav className="kopf-nav" aria-label="Hauptnavigation">
              <NavLink to={basis} end className="kopf-nav-link">Protokolle</NavLink>
              <NavLink to={`${basis}/archiv`} className="kopf-nav-link">Archiv</NavLink>
            </nav>
          )}
        </div>
      </header>
      <main className="inhalt">
        <Outlet />
      </main>
      <footer className="fuss">
        <div className="fuss-inhalt">
          <span>Klassenrat{treffer ? ` · Klasse ${treffer.klasse.name} · ${treffer.schulhaus.name}` : ''}</span>
          <Link to="/">Klassenübersicht</Link>
        </div>
      </footer>
    </div>
  )
}
