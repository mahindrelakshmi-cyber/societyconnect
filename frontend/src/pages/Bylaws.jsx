import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'

const Bylaws = () => {
  const { user } = useAuth()
  const [rules, setRules] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', category: '' })
  const [adding, setAdding] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [message, setMessage] = useState('')

  const fetchRules = async (keyword = '') => {
    setLoading(true)
    try {
      const url = keyword ? `/api/rules?search=${keyword}` : '/api/rules'
      const res = await API.get(url)
      setRules(res.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchRules() }, [])

  useEffect(() => {
    const timer = setTimeout(() => { fetchRules(search) }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const handleAdd = async (e) => {
    e.preventDefault()
    setAdding(true)
    try {
      await API.post('/api/rules', form)
      setMessage('Bylaw added successfully!')
      setForm({ title: '', content: '', category: '' })
      setShowForm(false)
      fetchRules()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to add bylaw')
    } finally {
      setAdding(false)
    }
  }

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <div style={styles.topRow}>
          <h2 style={styles.heading}>Society bylaws</h2>
          {user?.role === 'admin' && (
            <button onClick={() => setShowForm(!showForm)} style={styles.addBtn}>
              {showForm ? 'Cancel' : '+ Add bylaw'}
            </button>
          )}
        </div>

        {message && <div style={styles.success}>{message}</div>}

        {showForm && user?.role === 'admin' && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>Add new bylaw</h3>
            <form onSubmit={handleAdd}>
              <div style={styles.field}>
                <label style={styles.label}>Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  style={styles.input} placeholder='Rule title' required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  style={styles.input} placeholder='e.g. Renovation, Parking, Pets' required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Content</label>
                <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
                  style={{ ...styles.input, height: '100px', resize: 'vertical' }}
                  placeholder='Full rule text' required />
              </div>
              <button type='submit' style={styles.btn} disabled={adding}>
                {adding ? 'Adding...' : 'Add bylaw'}
              </button>
            </form>
          </div>
        )}

        <input value={search} onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput} placeholder='Search bylaws... e.g. balcony, parking, pets' />

        {loading ? (
          <p style={styles.loading}>Searching...</p>
        ) : rules.length === 0 ? (
          <p style={styles.empty}>No bylaws found. {search && 'Try a different keyword.'}</p>
        ) : (
          rules.map((r) => (
            <div key={r._id} style={styles.card}>
              <div style={styles.cardTop}>
                <span style={styles.ruleTitle}>{r.title}</span>
                <span style={styles.catBadge}>{r.category}</span>
              </div>
              <p style={styles.ruleContent}>{r.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#F9FAFB' },
  content: { maxWidth: '800px', margin: '0 auto', padding: '32px 24px' },
  topRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  heading: { fontSize: '22px', fontWeight: '700', color: '#111' },
  addBtn: { padding: '8px 18px', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  success: { background: '#D1FAE5', color: '#065F46', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
  formCard: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px', marginBottom: '24px' },
  formTitle: { fontSize: '15px', fontWeight: '600', color: '#374151', marginBottom: '14px' },
  field: { marginBottom: '14px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '5px' },
  input: { width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  btn: { padding: '10px 24px', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  searchInput: { width: '100%', padding: '12px 16px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', outline: 'none', marginBottom: '20px', boxSizing: 'border-box', background: '#fff' },
  loading: { color: '#9CA3AF', fontSize: '14px' },
  empty: { color: '#9CA3AF', fontSize: '14px' },
  card: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '18px', marginBottom: '12px' },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  ruleTitle: { fontWeight: '600', fontSize: '15px', color: '#111' },
  catBadge: { fontSize: '11px', padding: '2px 10px', borderRadius: '99px', background: '#EEF2FF', color: '#4338CA', fontWeight: '500' },
  ruleContent: { fontSize: '13px', color: '#666', lineHeight: '1.6' },
}

export default Bylaws
