import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>SocietyConnect</div>
      <div style={styles.links}>
        <Link to='/dashboard' style={styles.link}>Dashboard</Link>
        <Link to='/complaints' style={styles.link}>Complaints</Link>
        <Link to='/bylaws' style={styles.link}>Bylaws</Link>
        <Link to='/accounts' style={styles.link}>Accounts</Link>
      </div>
      <div style={styles.right}>
        <span style={styles.username}>Hi, {user?.name}</span>
        <span style={{ ...styles.badge, background: user?.role === 'admin' ? '#7F77DD' : '#1D9E75' }}>
          {user?.role}
        </span>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 24px', height: '60px', background: '#fff',
    borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 100,
  },
  brand: { fontWeight: '700', fontSize: '18px', color: '#7F77DD' },
  links: { display: 'flex', gap: '24px' },
  link: { textDecoration: 'none', color: '#555', fontSize: '14px', fontWeight: '500' },
  right: { display: 'flex', alignItems: 'center', gap: '12px' },
  username: { fontSize: '14px', color: '#555' },
  badge: {
    fontSize: '11px', padding: '2px 10px', borderRadius: '99px',
    color: '#fff', fontWeight: '500',
  },
  logoutBtn: {
    padding: '6px 14px', borderRadius: '8px', border: '1px solid #e5e7eb',
    background: 'transparent', cursor: 'pointer', fontSize: '13px', color: '#555',
  },
}

export default Navbar
