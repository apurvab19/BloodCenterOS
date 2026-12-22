import styles from './Badge.module.css'

/**
 * variant: 'success' | 'danger' | 'warning' | 'info' | 'default'
 */
export default function Badge({ children, variant = 'default' }) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {children}
    </span>
  )
}
