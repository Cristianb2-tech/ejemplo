import { useApp } from '../context/AppContext'
import { getInitials } from '../services/utils'

const NAV_ITEMS = [
  { page: 'dashboard',     icon: 'ti-layout-dashboard', label: 'Dashboard' },
  { page: 'ventas',        icon: 'ti-shopping-cart',    label: 'Ventas' },
  { page: 'inventario',    icon: 'ti-package',          label: 'Inventario' },
  { page: 'clientes',      icon: 'ti-users',            label: 'Clientes' },
  { page: 'reportes',      icon: 'ti-chart-bar',        label: 'Reportes' },
  { page: 'auditoria',     icon: 'ti-shield-check',     label: 'Auditoría' },
  { page: 'configuracion', icon: 'ti-settings',         label: 'Configuración' },
]

export default function Sidebar({ activePage, onNav }) {
  const { state } = useApp()
  const { config } = state
  const initials = getInitials(config.adminName || 'Admin')

  return (
    <aside className="sidebar">
      <div className="sb-brand">
        <div className="sb-logo">
          <div className="sb-logo-icon">
            <i className="ti ti-building-store" style={{ fontSize: 20, color: '#e0d4ff' }} />
          </div>
          <div>
            <div className="sb-name">{config.nombre || 'Mi Tienda'}</div>
            <div className="sb-sub">{config.adminName || 'Admin'}</div>
          </div>
        </div>
        <div className="sb-plan"><span>Plan Business</span></div>
      </div>

      <nav className="sb-nav">
        {NAV_ITEMS.map(({ page, icon, label }) => (
          <button
            key={page}
            className={`sb-item${activePage === page ? ' active' : ''}`}
            onClick={() => onNav(page)}
          >
            <i className={`ti ${icon}`} />
            {label}
          </button>
        ))}
      </nav>

      <div className="sb-footer">
        <div className="sb-avatar">{initials}</div>
        <div className="sb-footer-info">
          <div className="sb-footer-name">{config.adminName || 'Admin'}</div>
          <div className="sb-footer-role">Admin</div>
        </div>
        <button className="sb-logout" title="Cerrar sesión">
          <i className="ti ti-logout" />
        </button>
      </div>
    </aside>
  )
}
