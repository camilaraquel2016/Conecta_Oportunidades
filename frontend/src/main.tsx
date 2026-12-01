import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import '@fontsource-variable/inter'
import './index.css'

import { AuthProvider } from './contexto/AuthContexto'
import { Layout } from './componentes/Layout'
import { RotaProtegida } from './componentes/RotaProtegida'
import { Vitrine } from './paginas/Vitrine'
import { Detalhe } from './paginas/Detalhe'
import { Entrar } from './paginas/Entrar'
import { MinhasOportunidades } from './paginas/MinhasOportunidades'
import { FormularioOportunidade } from './paginas/FormularioOportunidade'
import { NaoEncontrada } from './paginas/NaoEncontrada'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            {/* Telas públicas */}
            <Route path="/" element={<Vitrine />} />
            <Route path="/oportunidades/:id" element={<Detalhe />} />
            <Route path="/entrar" element={<Entrar />} />

            {/* Telas de quem publica (precisam de login) */}
            <Route element={<RotaProtegida />}>
              <Route path="/minhas" element={<MinhasOportunidades />} />
              <Route path="/publicar" element={<FormularioOportunidade />} />
              <Route path="/minhas/:id/editar" element={<FormularioOportunidade />} />
            </Route>

            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
