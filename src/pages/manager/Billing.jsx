import { useState } from 'react'
import { invoices, MONTHLY_REVENUE } from '../../data/mockData'
import styles from './Billing.module.css'

const statusColors = {
  'payée': { bg: '#e8f5e9', color: '#2e7d32' },
  'en attente': { bg: '#fff8e1', color: '#f57f17' },
  'en retard': { bg: '#ffebee', color: '#c62828' },
}

function Billing() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? invoices
    : invoices.filter(i => i.status === filter)

  const totalPaid = invoices.filter(i => i.status === 'payée').reduce((sum, i) => sum + i.amount, 0)
  const totalPending = invoices.filter(i => i.status === 'en attente').reduce((sum, i) => sum + i.amount, 0)
  const totalLate = invoices.filter(i => i.status === 'en retard').reduce((sum, i) => sum + i.amount, 0)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Facturation</h1>
        <p>Mars 2026</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.green}`}>
          <p className={styles.statLabel}>Encaissé</p>
          <p className={styles.statValue}>{totalPaid}€</p>
        </div>
        <div className={`${styles.statCard} ${styles.orange}`}>
          <p className={styles.statLabel}>En attente</p>
          <p className={styles.statValue}>{totalPending}€</p>
        </div>
        <div className={`${styles.statCard} ${styles.red}`}>
          <p className={styles.statLabel}>En retard</p>
          <p className={styles.statValue}>{totalLate}€</p>
        </div>
        <div className={`${styles.statCard} ${styles.blue}`}>
          <p className={styles.statLabel}>Total mensuel</p>
          <p className={styles.statValue}>{MONTHLY_REVENUE}€</p>
        </div>
      </div>

      <div className={styles.filters}>
        {['all', 'payée', 'en attente', 'en retard'].map(f => (
          <button
            key={f}
            className={`${styles.filter} ${filter === f ? styles.filterActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'Toutes' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <span>Membre</span>
          <span>Description</span>
          <span>Montant</span>
          <span>Échéance</span>
          <span>Statut</span>
        </div>
        {filtered.map(invoice => (
          <div key={invoice.id} className={styles.tableRow}>
            <span className={styles.memberName}>{invoice.memberName}</span>
            <span className={styles.desc}>{invoice.description}</span>
            <span className={styles.amount}>{invoice.amount}€</span>
            <span className={styles.date}>{invoice.dueDate}</span>
            <span
              className={styles.status}
              style={{
                background: statusColors[invoice.status].bg,
                color: statusColors[invoice.status].color,
              }}
            >
              {invoice.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Billing