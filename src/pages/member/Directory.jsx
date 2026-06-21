import { useState } from 'react'
import { members } from '../../data/mockData'
import styles from './Directory.module.css'

function Directory() {
  const [search, setSearch] = useState('')

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Annuaire</h1>
        <p>Retrouvez vos collègues de l'espace</p>
      </div>

      <div className={styles.searchBar}>
        <span>🔍</span>
        <input
          type="text"
          placeholder="Rechercher par nom ou compétence..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.grid}>
        {filtered.map(member => (
          <div key={member.id} className={styles.card}>
            <div className={styles.avatarWrapper}>
              <div className={styles.avatar}>{member.name.charAt(0)}</div>
              {member.isOnline && <span className={styles.onlineDot} />}
            </div>
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>
            <p className={styles.company}>{member.company}</p>
            <div className={styles.skills}>
              {member.skills.map(skill => (
                <span key={skill} className={styles.skill}>{skill}</span>
              ))}
            </div>
            <a href={`mailto:${member.email}`} className={styles.contactBtn}>
              ✉ Contacter
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Directory