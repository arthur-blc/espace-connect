import { useState } from 'react'
import { members } from '../../data/mockData'
import styles from './Members.module.css'

function ManagerMembers() {
  const [search, setSearch] = useState('')

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.company.toLowerCase().includes(search.toLowerCase()) ||
    m.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Membres</h1>
          <p>{members.length} membres inscrits</p>
        </div>
      </div>

      <div className={styles.searchBar}>
        <span>🔍</span>
        <input
          type="text"
          placeholder="Rechercher par nom, entreprise, compétence..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.grid}>
        {filtered.map(member => (
          <div key={member.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>{member.name.charAt(0)}</div>
                {member.isOnline && <span className={styles.onlineDot} />}
              </div>
              <div className={styles.memberInfo}>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <p>{member.company}</p>
              </div>
              <span className={styles.badge}>{member.subscription}</span>
            </div>

            <div className={styles.skills}>
              {member.skills.map(skill => (
                <span key={skill} className={styles.skill}>{skill}</span>
              ))}
            </div>

            <div className={styles.cardFooter}>
              <a href={`mailto:${member.email}`} className={styles.link}>✉ Email</a>
              <a href={`tel:${member.phone}`} className={styles.link}>📞 Appeler</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManagerMembers