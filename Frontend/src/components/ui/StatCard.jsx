import styles from './StatCard.module.css'

/**
 * icon:  lucide-react element
 * trend: '+12%' string (optional)
 * color: 'red' | 'gray' (default red)
 */
export default function StatCard({ title, value, icon, trend, color = 'red' }) {
  return (
    <div className={styles.card}>
      <div className={`${styles.iconWrap} ${styles[color]}`}>
        {icon}
      </div>
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        <p className={styles.value}>{value}</p>
        {trend && <p className={styles.trend}>{trend}</p>}
      </div>
    </div>
  )
}
