import { members } from '../../data/mockData'
import styles from './Profile.module.css'

const me = members.find(m => m.id === '2')

function Profile() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Mon profil</h1>
      </div>

      <div className={styles.card}>
        <div className={styles.profileHeader}>
          <div className={styles.avatar}>{me.name.charAt(0)}</div>
          <div>
            <h2 className={styles.name}>{me.name}</h2>
            <p className={styles.role}>{me.role}</p>
            <p className={styles.company}>{me.company}</p>
          </div>
          <span className={styles.badge}>{me.subscription}</span>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Informations</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{me.email}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Téléphone</span>
              <span className={styles.infoValue}>{me.phone}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Membre depuis</span>
              <span className={styles.infoValue}>{me.joinDate}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Abonnement</span>
              <span className={styles.infoValue}>{me.subscription}</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Compétences</h3>
          <div className={styles.skills}>
            {me.skills.map(skill => (
              <span key={skill} className={styles.skill}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile