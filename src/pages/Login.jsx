import styles from './Login.module.css'

function Login({ onLogin }) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <h1>Espace Connect</h1>
          <p>Plateforme de gestion de coworking</p>
        </div>

        <div className={styles.roles}>
          <button
            className={styles.roleBtn}
            onClick={() => onLogin({ name: 'Sarah Martin', role: 'manager' })}
          >
            <span className={styles.roleIcon}>🏢</span>
            <div>
              <h3>Gestionnaire</h3>
              <p>Dashboard, membres, réservations, facturation</p>
            </div>
          </button>

          <button
            className={`${styles.roleBtn} ${styles.roleBtnMember}`}
            onClick={() => onLogin({ name: 'Thomas Dupont', role: 'member' })}
          >
            <span className={styles.roleIcon}>👤</span>
            <div>
              <h3>Membre</h3>
              <p>Feed, annuaire, réservations, profil</p>
            </div>
          </button>
        </div>

        <p className={styles.hint}>Sélectionnez un rôle pour accéder à la démo</p>
      </div>
    </div>
  )
}

export default Login