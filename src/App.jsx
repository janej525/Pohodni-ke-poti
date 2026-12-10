import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import Domov from './pages/Domov'
import NiNajdeno from './pages/NiNajdeno'
import PodrobnostiPoti from './pages/PodrobnostiPoti'
import Poti from './pages/Poti'
import Prijava from './pages/Prijava'
import Registracija from './pages/Registracija'
import UrediPot from './pages/UrediPot'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Domov />} />
          <Route path="poti" element={<Poti />} />
          <Route path="poti/nova" element={<UrediPot />} />
          <Route path="poti/:id" element={<PodrobnostiPoti />} />
          <Route path="poti/:id/uredi" element={<UrediPot />} />
          <Route path="prijava" element={<Prijava />} />
          <Route path="registracija" element={<Registracija />} />
          <Route path="*" element={<NiNajdeno />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
