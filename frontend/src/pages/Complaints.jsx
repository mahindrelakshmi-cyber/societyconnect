import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import ComplaintCard from '../components/ComplaintCard'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'

const Complaints = () => {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ title: '', description: '', category: 'Other' })
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const fetchComplaints = async () => {
    try {
      const res = await API.get('/api/complaints')
      setComplaints(res.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchComplaints() }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await API.post('/api/complaints', form)
      setMessage('Complaint submitted successfully!')
      setForm({ title: '', description: '', category: 'Other' })
      fetchComplaints()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to submit complaint')
    } finally {
      setSubmitting(false)
    }
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/api/complaints/${id}`, { status })
      fetchComplaints()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this complaint?')) return
    try {
      await API.delete(`/api/complaints/${id}`)
      fetchComplaints()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <h2 style={styles.heading}>Complaints</h2>

        {user?.role === 'resident' && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>Submit a new complaint</h3>
            {message && <div style={styles.success}>{message}</div>}
            <form onSubmit={handleSubmit}>
              <div style={styles.field}>
                <label style={styles.label}>Title</label>
                <input name='title' value={form.title} onChange={handleChange}
                  style={styles.input} placeholder='Brief title of the issue' required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Category</label>
                <select name='category' value={form.category} onChange={handleChange} style={styles.input}>
                  {['Lift', 'Water', 'Electricity', 'Security', 'Cleanliness', 'Other'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Description</label>
                <textarea name='description' value={form.description} onChange={handleChange}
                  style={{ ...styles.input, height: '90px', resize: 'vertical' }}
                  placeholder='Describe the issue in detail' required />
              </div>
              <button type='submit' style={styles.btn} disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit complaint'}
              </button>
            </form>
          </div>
        )}

        <h3 style={styles.listTitle}>
          {user?.role === 'admin' ? 'All complaints' : 'Your complaints'}
        </h3>

        {loading ? (
          <p style={styles.loading}>Loading complaints...</p>
        ) : complaints.length === 0 ? (
          <p style={styles.empty}>No complaints found.</p>
        ) : (
          complaints.map((c) => (
            <div key={c._id}>
              <ComplaintCard complaint={c} />
              {user?.role === 'admin' && (
                <div style={styles.adminRow}>
                  <select value={c.status}
                    onChange={(e) => handleStatusUpdate(c._id, e.target.value)}
                    style={styles.select}>
                    {['Pending', 'In Progress', 'Resolved'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <button onClick={() => handleDelete(c._id)} style={styles.deleteBtn}>Delete</button>
                </div>
              )}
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
  heading: { fontSize: '22px', fontWeight: '700', color: '#111', marginBottom: '24px' },
  formCard: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px', marginBottom: '32px' },
  formTitle: { fontSize: '16px', fontWeight: '600', color: '#374151', marginBottom: '16px' },
  success: { background: '#D1FAE5', color: '#065F46', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
  field: { marginBottom: '14px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '5px' },
  input: { width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  btn: { padding: '10px 24px', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  listTitle: { fontSize: '16px', fontWeight: '600', color: '#374151', marginBottom: '16px' },
  loading: { color: '#9CA3AF', fontSize: '14px' },
  empty: { color: '#9CA3AF', fontSize: '14px' },
  adminRow: { display: 'flex', gap: '10px', marginTop: '-6px', marginBottom: '12px', paddingLeft: '4px' },
  select: { padding: '6px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
  deleteBtn: { padding: '6px 14px', background: '#FEE2E2', color: '#991B1B', border: 'none', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
}

export default Complaints
