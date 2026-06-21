import { useState } from 'react'
import { bookings } from '../../data/mockData'
import styles from './Reservations.module.css'

const statusColors = {
  'confirmée': { bg: '#e8f5e9', color: '#2e7d32' },
  'en attente': { bg: '#fff8e1', color: '#f57f17' },
  'annulée': { bg: '#ffebee', color: '#c62828' },
}

function ManagerReservations() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Réservations</h1>
          <p>{bookings.length} réservations au total</p>
        </div>
      </div>

      <div className={styles.filters}>
        <button className={`${styles.filter} ${filter === 'all' ? styles.filterActive : ''}`} onClick={() => setFilter('all')}>
          Toutes ({bookings.length})
        </button>
        <button className={`${styles.filter} ${filter === 'confirmée' ? styles.filterActive : ''}`} onClick={() => setFilter('confirmée')}>
          Confirmées ({bookings.filter(b => b.status === 'confirmée').length})
        </button>
        <button className={`${styles.filter} ${filter === 'en attente' ? styles.filterActive : ''}`} onClick={() => setFilter('en attente')}>
          En attente ({bookings.filter(b => b.status === 'en attente').length})
        </button>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <span>Membre</span>
          <span>Ressource</span>
          <span>Date</span>
          <span>Horaire</span>
          <span>Statut</span>
        </div>
        {filtered.map(booking => (
          <div key={booking.id} className={styles.tableRow}>
            <span className={styles.memberName}>{booking.memberName}</span>
            <span className={styles.resource}>
              {booking.resourceType === 'bureau' ? `Bureau ${booking.resourceId}` : `Salle ${booking.resourceId}`}
            </span>
            <span className={styles.date}>{booking.date}</span>
            <span className={styles.time}>{booking.startTime} - {booking.endTime}</span>
            <span
              className={styles.status}
              style={{
                background: statusColors[booking.status].bg,
                color: statusColors[booking.status].color,
              }}
            >
              {booking.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManagerReservations