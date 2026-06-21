import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const managerLinks = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/members', label: 'Membres', icon: '👥' },
  { to: '/reservations', label: 'Réservations', icon: '📅' },
  { to: '/billing', label: 'Facturation', icon: '💳' },
]

const memberLinks = [
  { to: '/', label: 'Feed', icon: '🏠' },
  { to: '/directory', label: 'Annuaire', icon: '📒' },
  { to: '/reservations', label: 'Réservations', icon: '📅' },
  { to: '/profile', label: 'Mon profil', icon: '👤' },
]

function Sidebar({ user, onLogout }) {
  const links = user.role === 'manager' ? managerLinks : memberLinks

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>Espace Connect</h2>
        <span className={styles.roleTag}>
          {user.role === 'manager' ? 'Gestionnaire' : 'Membre'}
        </span>
      </div>

      <nav className={styles.nav}>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.linkActive : ''}`
            }
          >
            <span className={styles.icon}>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.user}>
          <div className={styles.avatar}>
            {user.name.charAt(0)}
          </div>
          <div>
            <p className={styles.userName}>{user.name}</p>
            <p className={styles.userRole}>{user.role}</p>
          </div>
        </div>
        <button className={styles.logout} onClick={onLogout}>
          Déconnexion
        </button>
      </div>
    </aside>
  )
}

export default Sidebar