import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, UserCheck, Droplets,
  FlaskConical, Package, ClipboardList,
  // Building2, BarChart2, Settings, -- deferred modules
  LogOut
} from 'lucide-react'
import { clearSession } from '../../services/authService'
import styles from './Sidebar.module.css'

const nav = [
  { to: '/',           label: 'Dashboard',       icon: <LayoutDashboard size={18} /> },
  { to: '/donors',     label: 'Donors',           icon: <Users size={18} /> },
  { to: '/screening',  label: 'Donor Screening',  icon: <UserCheck size={18} /> },
  { to: '/collection', label: 'Collection',       icon: <Droplets size={18} /> },
  { to: '/testing',    label: 'Blood Testing',    icon: <FlaskConical size={18} /> },
  { to: '/inventory',  label: 'Inventory',        icon: <Package size={18} /> },
  { to: '/requests',   label: 'Requests',         icon: <ClipboardList size={18} /> },

  // ── Deferred — implement after core flow is stable ──────
  // { to: '/issue',     label: 'Blood Issue',   icon: <Droplets size={18} /> },
  // { to: '/camps',     label: 'Blood Camps',   icon: <Building2 size={18} /> },
  // { to: '/billing',   label: 'Billing',       icon: <Building2 size={18} /> },
  // { to: '/reports',   label: 'Reports',       icon: <BarChart2 size={18} /> },
  // { to: '/admin',     label: 'Admin',         icon: <Settings size={18} /> },
]

export default function Sidebar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearSession()
    navigate('/login')
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <Droplets size={22} className={styles.brandIcon} />
        <span className={styles.brandName}>BloodCenter<b>OS</b></span>
      </div>

      <nav className={styles.nav}>
        {nav.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.linkIcon}>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button className={styles.logout} onClick={handleLogout}>
        <LogOut size={16} />
        <span>Logout</span>
      </button>
    </aside>
  )
}
