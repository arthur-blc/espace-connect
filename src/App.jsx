import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/manager/Dashboard'
import ManagerMembers from './pages/manager/Members'
import ManagerReservations from './pages/manager/Reservations'
import Billing from './pages/manager/Billing'
import Feed from './pages/member/Feed'
import Directory from './pages/member/Directory'
import MemberReservations from './pages/member/Reservations'
import Profile from './pages/member/Profile'
import Sidebar from './components/Sidebar/Sidebar'

function App() {
  const [user, setUser] = useState(null)
  // user = { name, role } où role = 'manager' ou 'member'

  if (!user) {
    return <Login onLogin={setUser} />
  }

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar user={user} onLogout={() => setUser(null)} />
        <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          <Routes>
            {user.role === 'manager' ? (
              <>
                <Route path="/" element={<Dashboard />} />
                <Route path="/members" element={<ManagerMembers />} />
                <Route path="/reservations" element={<ManagerReservations />} />
                <Route path="/billing" element={<Billing />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            ) : (
              <>
                <Route path="/" element={<Feed />} />
                <Route path="/directory" element={<Directory />} />
                <Route path="/reservations" element={<MemberReservations />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App