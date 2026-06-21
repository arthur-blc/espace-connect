import styles from './StatCard.module.css'

function StatCard({ title, value, subtitle, color, trend }) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <p className={styles.title}>{title}</p>
      <p className={styles.value}>{value}</p>
      <p className={styles.subtitle}>{subtitle}</p>
      {trend && <p className={styles.trend}>↑ {trend}</p>}
    </div>
  )
}

export default StatCard