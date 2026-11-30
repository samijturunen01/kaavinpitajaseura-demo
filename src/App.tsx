import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Places } from './pages/Places'
import { PlacePage } from './pages/PlacePage'
import { Events } from './pages/Events'
import { Join } from './pages/Join'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Credits } from './pages/Credits'
import { NotFound } from './pages/NotFound'
import { places } from './data/places'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="kohteet" element={<Places />} />
        {places.map((p) => (
          <Route key={p.id} path={p.path.slice(1)} element={<PlacePage key={p.id} id={p.id} />} />
        ))}
        <Route path="tapahtumat" element={<Events />} />
        <Route path="jaseneksi" element={<Join />} />
        <Route path="yhdistys" element={<About />} />
        <Route path="yhteystiedot" element={<Contact />} />
        <Route path="kuvalahteet" element={<Credits />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
