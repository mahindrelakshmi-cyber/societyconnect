import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0, rules: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [compRes, ruleRes] = await Promise.all([
          API.get('/api/complaints'),
          API.get('/api/rules'),
        ])
        const complaints = compRes.data.data
        setStats({
          total: complaints.length,
          pending: complaints.filter((c) => c.status === 'Pending').length,
          resolved: complaints.filter((c) => c.status === 'Resolved').length,
          rules: ruleRes.data.data.length,
        })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const cards = [
    { label: 'Total complaints', value: stats.total, color: '#7F77DD' },
    { label: 'Pending', value: stats.pending, color: '#D85A30' },
    { label: 'Resolved', value: stats.resolved, color: '#1D9E75' },
    { label: 'Total bylaws', value: stats.rules, color: '#378ADD' },
  ]

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <h2 style={styles.heading}>Welcome back, {user?.name}! 👋</h2>
        <p style={styles.sub}>Here's what's happening in your society today.</p>
        {loading ? (
          <p style={styles.loading}>Loading stats...</p>
        ) : (
          <div style={styles.grid}>
            {cards.map((c) => (
              <div key={c.label} style={styles.card}>
                <div style={{ ...styles.cardVal, color: c.color }}>{c.value}</div>
                <div style={styles.cardLabel}>{c.label}</div>
              </div>
            ))}
          </div>
        )}
        <div style={styles.infoBox}>
          <p style={styles.infoText}>
            You are logged in as <strong>{user?.role}</strong>.
            {user?.role === 'admin'
              ? ' You can manage complaints, add bylaws, and upload monthly accounts.'
              : ' You can submit complaints, search bylaws, and view accounts.'}
          </p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#F9FAFB' },
  content: { maxWidth: '900px', margin: '0 auto', padding: '32px 24px' },
  heading: { fontSize: '22px', fontWeight: '700', color: '#111', marginBottom: '4px' },
  sub: { fontSize: '14px', color: '#9CA3AF', marginBottom: '28px' },
  loading: { color: '#9CA3AF', fontSize: '14px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '28px' },
  card: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px', textAlign: 'center' },
  cardVal: { fontSize: '36px', fontWeight: '700', marginBottom: '6px' },
  cardLabel: { fontSize: '13px', color: '#9CA3AF', fontWeight: '500' },
  infoBox: { background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '12px', padding: '16px 20px' },
  infoText: { fontSize: '14px', color: '#3730A3', lineHeight: '1.6' },
}

export default Dashboard
