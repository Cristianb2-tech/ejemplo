import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Ventas from './pages/Ventas'
import Inventario from './pages/Inventario'
import Clientes from './pages/Clientes'
import Reportes from './pages/Reportes'
import Auditoria from './pages/Auditoria'
import Configuracion from './pages/Configuracion'

const PAGES = {
  dashboard:     Dashboard,
  ventas:        Ventas,
  inventario:    Inventario,
  clientes:      Clientes,
  reportes:      Reportes,
  auditoria:     Auditoria,
  configuracion: Configuracion,
}

function Shell() {
  const [activePage, setActivePage] = useState('dashboard')
  const PageComponent = PAGES[activePage] || Dashboard

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNav={setActivePage} />
      <main className="main-content">
        <PageComponent onNav={setActivePage} />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
