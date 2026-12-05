import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import CacPage from './pages/CacPage.tsx'
import Campero from './pages/Campero.tsx'
import ConociendoColoniaPage from './pages/ConociendoColoniaPage.tsx'
import ComboPage from './pages/Combo.tsx'
import Header from './Header/Header.tsx'
import Footer from './Footer/Footer.tsx'
import Resultados6k from './TripleCorona/Campeonato/Resultados_6k.tsx'
import Resultados12k from './TripleCorona/Campeonato/Resultados12k.tsx'
import Resultados21k from './TripleCorona/Campeonato/Resultados21k.tsx'
import ScrollToTop from './ScrollToTop.tsx'
import ManchegaTrailCard from './pages/ManchegaTrail.tsx'
import Resultados5k from './Combo/Resultados5k.tsx'
import Resultados10k from './Combo/Resultados10k.tsx'
import ResultadosComboPage from './Combo/ResultadosComboPage.tsx'
import ResultadosConociendoPage from './Conociendo Colonia/Campeonato/ResultadosConociendoPage.tsx'
import TripleCorona2026 from './TripleCorona/TripleCorona2026.tsx'
import Triexperience from './pages/Triexperience.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <main className="flex min-h-screen flex-col bg-black">
        <Header />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/cac" element={<CacPage />} />
          <Route path="/cac/triple-corona-2026" element={<TripleCorona2026 />} />
          <Route path="/campero" element={<Campero />} />
          <Route path="/triexperience" element={<Triexperience />} />
          <Route path="/conociendo-colonia-mtb" element={<ConociendoColoniaPage />} />
          <Route path="/conociendo-colonia-mtb/resultados" element={<ResultadosConociendoPage />} />
          <Route path="/combo" element={<ComboPage />} />
          <Route path="/combo/resultados" element={<ResultadosComboPage />} />
          <Route path="/combo/resultados-5k" element={<Resultados5k />} />
          <Route path="/combo/resultados-10k" element={<Resultados10k />} />
          <Route path="/triple-corona/resultados-6k" element={<Resultados6k />} />
          <Route path="/triple-corona/resultados-12k" element={<Resultados12k />} />
          <Route path="/triple-corona/resultados-21k" element={<Resultados21k />} />
          <Route path='/lamanchegatrail' element={<ManchegaTrailCard />} />
        </Routes>
        <Footer />
      </main>
    </BrowserRouter>
  </StrictMode>,
)
