import { useState } from 'react'
import { bookings } from '../../data/mockData'
import styles from './Reservations.module.css'

const myBookings = bookings.filter(b => b.memberId === '2')

function MemberReservations() {
  const [showForm, setShowForm] = useState(false)
  const [type, setType] = useState('bureau')
  const [date, setDate] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [myList, setMyList] = useState(myBookings)

  const handleSubmit = () => {
    if (!date || !start || !end) return
    setMyList(prev => [...prev, {
      id: `b${Date.now()}`,
      memberId: '2',
      memberName: 'Thomas Dupont',
      resourceType: type,
      resourceId: Math.floor(Math.random() * 10) + 1,
      date, startTime: start, endTime: end,
      status: 'en attente',
    }])
    setShowForm(false)
    setDate(''); setStart(''); setEnd('')
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Mes réservations</h1>
          <p>{myList.length} réservation{myList.length > 1 ? 's' : ''}</p>
        </div>
        <button className={styles.newBtn} onClick={() => setShowForm(!showForm)}>
          + Nouvelle réservation
        </button>
      </div>

      {showForm && (
        <div className={styles.form}>
          <h3 className={styles.formTitle}>Nouvelle réservation</h3>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label>Type</label>
              <select value={type} onChange={e => setType(e.target.value)} className={styles.select}>
                <option value="bureau">Bureau</option>
                <option value="salle">Salle de réunion</option>
              </select>
            </div>
            <div className={styles.field}>
              <label>Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className={styles.input} />
            </div>
            <div className={styles.field}>
              <label>Début</label>
              <input type="time" value={start} onChange={e => setStart(e.target.value)} className={styles.input} />
            </div>
            <div className={styles.field}>
              <label>Fin</label>
              <input type="time" value={end} onChange={e => setEnd(e.target.value)} className={styles.input} />
            </div>
          </div>
          <div className={styles.formActions}>
            <button className={styles.cancelBtn} onClick={() => setShowForm(false)}>Annuler</button>
            <button className={styles.submitBtn} onClick={handleSubmit}>Réserver</button>
          </div>
        </div>
      )}

      <div className={styles.list}>
        {myList.map(b => (
          <div key={b.id} className={styles.item}>
            <div className={styles.itemIcon}>
              {b.resourceType === 'bureau' ? '🖥️' : '🏠'}
            </div>
            <div className={styles.itemInfo}>
              <p className={styles.itemTitle}>
                {b.resourceType === 'bureau' ? `Bureau ${b.resourceId}` : `Salle ${b.resourceId}`}
              </p>
              <p className={styles.itemDate}>{b.date} · {b.startTime} - {b.endTime}</p>
            </div>
            <span className={styles.itemStatus} style={{
              background: b.status === 'confirmée' ? '#e8f5e9' : '#fff8e1',
              color: b.status === 'confirmée' ? '#2e7d32' : '#f57f17',
            }}>
              {b.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MemberReservations