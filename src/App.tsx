import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Startseite from './pages/Startseite'
import KlassenSeite from './pages/KlassenSeite'
import ProtokollSeite from './pages/ProtokollSeite'
import ArchivSeite from './pages/ArchivSeite'
import NichtGefunden from './pages/NichtGefunden'

// HashRouter, damit die Seite ohne Server-Konfiguration (z. B. GitHub Pages) funktioniert.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Startseite />} />
          <Route path=":schulhausId/:klassenId" element={<KlassenSeite />} />
          <Route path=":schulhausId/:klassenId/archiv" element={<ArchivSeite />} />
          <Route path=":schulhausId/:klassenId/protokoll/:protokollId" element={<ProtokollSeite />} />
          <Route path="*" element={<NichtGefunden />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
