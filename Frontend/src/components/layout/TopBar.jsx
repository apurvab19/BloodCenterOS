import { Bell, Search, User } from 'lucide-react'
import styles from './TopBar.module.css'

export default function TopBar({ title }) {
  return (
    <header className={styles.topbar}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.right}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input className={styles.search} placeholder="Search..." />
        </div>
        <button className={styles.iconBtn} aria-label="Notifications">
          <Bell size={18} />
          <span className={styles.badge} />
        </button>
        <div className={styles.avatar}>
          <User size={16} />
        </div>
      </div>
    </header>
  )
}
