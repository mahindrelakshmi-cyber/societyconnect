import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await API.post('/api/auth/login', form)
      login(res.data.data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>SocietyConnect</h2>
        <p style={styles.subtitle}>Sign in to your account</p>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input name='email' type='email' value={form.email} onChange={handleChange}
              style={styles.input} placeholder='Enter your email' required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input name='password' type='password' value={form.password} onChange={handleChange}
              style={styles.input} placeholder='Enter your password' required />
          </div>
          <button type='submit' style={styles.btn} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={styles.foot}>Don't have an account? <Link to='/register' style={styles.linkTxt}>Register</Link></p>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F9FAFB' },
  card: { background: '#fff', padding: '40px', borderRadius: '16px', border: '1px solid #e5e7eb', width: '100%', maxWidth: '400px' },
  title: { fontSize: '24px', fontWeight: '700', color: '#7F77DD', textAlign: 'center', marginBottom: '4px' },
  subtitle: { fontSize: '14px', color: '#9CA3AF', textAlign: 'center', marginBottom: '24px' },
  error: { background: '#FEE2E2', color: '#991B1B', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
  field: { marginBottom: '16px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '12px', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' },
  foot: { textAlign: 'center', marginTop: '20px', fontSize: '13px', color: '#9CA3AF' },
  linkTxt: { color: '#7F77DD', fontWeight: '500', textDecoration: 'none' },
}

export default Login
