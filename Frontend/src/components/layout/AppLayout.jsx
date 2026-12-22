import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import styles from './AppLayout.module.css'

const titles = {
  '/':            'Dashboard',
  '/donors':      'Donors',
  '/donors/add':  'Register New Donor',
  '/screening':   'Donor Screening',
  '/collection':  'Blood Collection',
  '/testing':     'Blood Testing',
  '/components':  'Component Preparation',
  '/inventory':   'Inventory',
  '/requests':    'Hospital Requests',
  '/issue':       'Blood Issue',
  '/camps':       'Blood Camps',
  '/billing':     'Billing',
  '/reports':     'Reports',
  '/hospitals':   'Hospitals',
  '/settings':    'Settings',
}

export default function AppLayout({ children }) {
  const { pathname } = useLocation()

  // match dynamic routes like /donors/edit/2
  const getTitle = () => {
    if (pathname.startsWith('/donors/edit/')) return 'Edit Donor'
    if (pathname.startsWith('/screening/add')) return 'Add Screening'
    if (pathname.startsWith('/collection/add')) return 'Add Collection'
    if (pathname.startsWith('/camps/')) return 'Camp Detail'
    return titles[pathname] ?? 'BloodCenterOS'
  }

  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <TopBar title={getTitle()} />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  )
}
