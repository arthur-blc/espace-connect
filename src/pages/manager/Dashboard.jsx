import { useState } from 'react'
import { bookings, invoices, members, TOTAL_DESKS, OCCUPIED_DESKS, MONTHLY_REVENUE, PENDING_INVOICES } from '../../data/mockData'
import StatCard from '../../components/StatCard/StatCard'
import styles from './Dashboard.module.css'

function Dashboard() {
  const occupancyRate = Math.round((OCCUPIED_DESKS / TOTAL_DESKS) * 100)
  const todayBookings = bookings.filter(b => b.date === '2026-03-03')
  const lateInvoices = invoices.filter(i => i.status === 'en retard')
  const onlineMembers = members.filter(m => m.isOnline).length

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Bonjour, Sarah 👋</h1>
        <p>Voici le résumé de votre espace aujourd'hui.</p>
      </div>

      <div className={styles.statsGrid}>
        <StatCard
          title="Taux d'occupation"
          value={`${occupancyRate}%`}
          subtitle={`${OCCUPIED_DESKS}/${TOTAL_DESKS} bureaux`}
          color="blue"
          trend="+5% ce mois"
        />
        <StatCard
          title="Revenus mensuels"
          value={`${MONTHLY_REVENUE.toLocaleString('fr-FR')}€`}
          subtitle="Mars 2026"
          color="green"
          trend="+12%"
        />
        <StatCard
          title="Factures en attente"
          value={PENDING_INVOICES}
          subtitle="À relancer"
          color="orange"
        />
        <StatCard
          title="Membres actifs"
          value={members.length}
          subtitle={`${onlineMembers} en ligne`}
          color="purple"
        />
      </div>

      {lateInvoices.length > 0 && (
        <div className={styles.alert}>
          ⚠️ <strong>{lateInvoices.length} facture{lateInvoices.length > 1 ? 's' : ''} en retard</strong> — {lateInvoices.map(i => i.memberName).join(', ')}
        </div>
      )}

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>📅 Réservations du jour</h2>
          <div className={styles.bookingList}>
            {todayBookings.map(booking => (
              <div key={booking.id} className={styles.bookingItem}>
                <div className={styles.bookingInfo}>
                  <div className={`${styles.dot} ${booking.status === 'confirmée' ? styles.dotGreen : styles.dotOrange}`} />
                  <div>
                    <p className={styles.bookingName}>{booking.memberName}</p>
                    <p className={styles.bookingResource}>
                      {booking.resourceType === 'bureau' ? `Bureau ${booking.resourceId}` : `Salle ${booking.resourceId}`}
                    </p>
                  </div>
                </div>
                <span className={styles.bookingTime}>{booking.startTime} - {booking.endTime}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>🏢 Plan d'occupation</h2>
          <div className={styles.deskGrid}>
            {Array.from({ length: TOTAL_DESKS }, (_, i) => (
              <div
                key={i}
                className={`${styles.desk} ${i < OCCUPIED_DESKS ? styles.deskOccupied : styles.deskFree}`}
                title={`Bureau ${i + 1} — ${i < OCCUPIED_DESKS ? 'Occupé' : 'Libre'}`}
              >
                {i + 1}
              </div>
            ))}
          </div>
          <div className={styles.deskLegend}>
            <span><span className={styles.legendDotBlue} /> Occupé</span>
            <span><span className={styles.legendDotGray} /> Libre</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard