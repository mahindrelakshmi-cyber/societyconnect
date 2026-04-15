import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import AccountChart from '../components/AccountChart'
import { useAuth } from '../context/AuthContext'
import API from '../api/axios'

const Accounts = () => {
  const { user } = useAuth()
  const [accounts, setAccounts] = useState([])
  const [selected, setSelected] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [month, setMonth] = useState('')
  const [expenses, setExpenses] = useState([{ category: '', amount: '' }])
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const fetchAccounts = async () => {
    try {
      const res = await API.get('/api/accounts')
      setAccounts(res.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAccounts() }, [])

  const addExpenseRow = () => setExpenses([...expenses, { category: '', amount: '' }])

  const updateExpense = (i, field, value) => {
    const updated = [...expenses]
    updated[i][field] = value
    setExpenses(updated)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const parsed = expenses.map((ex) => ({ category: ex.category, amount: Number(ex.amount) }))
      await API.post('/api/accounts', { month, expenses: parsed })
      setMessage('Accounts uploaded successfully!')
      setMonth('')
      setExpenses([{ category: '', amount: '' }])
      setShowForm(false)
      fetchAccounts()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to upload accounts')
    } finally {
      setSubmitting(false)
    }
  }

  const current = accounts[selected]

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.content}>
        <div style={styles.topRow}>
          <h2 style={styles.heading}>Society accounts</h2>
          {user?.role === 'admin' && (
            <button onClick={() => setShowForm(!showForm)} style={styles.addBtn}>
              {showForm ? 'Cancel' : '+ Upload month'}
            </button>
          )}
        </div>

        {message && <div style={styles.success}>{message}</div>}

        {showForm && user?.role === 'admin' && (
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>Upload monthly expenses</h3>
            <form onSubmit={handleSubmit}>
              <div style={styles.field}>
                <label style={styles.label}>Month</label>
                <input value={month} onChange={(e) => setMonth(e.target.value)}
                  style={styles.input} placeholder='e.g. April 2025' required />
              </div>
              <label style={styles.label}>Expenses</label>
              {expenses.map((ex, i) => (
                <div key={i} style={styles.expRow}>
                  <input value={ex.category} onChange={(e) => updateExpense(i, 'category', e.target.value)}
                    style={{ ...styles.input, marginBottom: 0 }} placeholder='Category (e.g. Lift)' required />
                  <input type='number' value={ex.amount} onChange={(e) => updateExpense(i, 'amount', e.target.value)}
                    style={{ ...styles.input, marginBottom: 0, width: '140px' }} placeholder='Amount (₹)' required />
                </div>
              ))}
              <button type='button' onClick={addExpenseRow} style={styles.addRowBtn}>+ Add row</button>
              <button type='submit' style={styles.btn} disabled={submitting}>
                {submitting ? 'Uploading...' : 'Upload'}
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <p style={styles.loading}>Loading accounts...</p>
        ) : accounts.length === 0 ? (
          <p style={styles.empty}>No accounts uploaded yet.</p>
        ) : (
          <>
            <div style={styles.monthRow}>
              {accounts.map((a, i) => (
                <button key={a._id} onClick={() => setSelected(i)}
                  style={{ ...styles.monthBtn, ...(selected === i ? styles.monthActive : {}) }}>
                  {a.month}
                </button>
              ))}
            </div>
            {current && (
              <>
                <div style={styles.totalCard}>
                  <span style={styles.totalLabel}>Total expenses for {current.month}</span>
                  <span style={styles.totalVal}>
                    ₹{current.expenses.reduce((s, e) => s + e.amount, 0).toLocaleString('en-IN')}
                  </span>
                </div>
                <AccountChart expenses={current.expenses} />
                <div style={styles.tableWrap}>
                  <table style={styles.table}>
                    <thead>
                      <tr style={styles.thead}>
                        <th style={styles.th}>Category</th>
                        <th style={{ ...styles.th, textAlign: 'right' }}>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {current.expenses.map((ex, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #F3F4F6' }}>
                          <td style={styles.td}>{ex.category}</td>
                          <td style={{ ...styles.td, textAlign: 'right', fontWeight: '600' }}>
                            ₹{ex.amount.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#F9FAFB' },
  content: { maxWidth: '900px', margin: '0 auto', padding: '32px 24px' },
  topRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  heading: { fontSize: '22px', fontWeight: '700', color: '#111' },
  addBtn: { padding: '8px 18px', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  success: { background: '#D1FAE5', color: '#065F46', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
  formCard: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px', marginBottom: '24px' },
  formTitle: { fontSize: '15px', fontWeight: '600', color: '#374151', marginBottom: '14px' },
  field: { marginBottom: '14px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '5px' },
  input: { width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '10px' },
  expRow: { display: 'flex', gap: '10px', marginBottom: '10px' },
  addRowBtn: { padding: '7px 14px', background: '#F3F4F6', border: 'none', borderRadius: '6px', fontSize: '13px', cursor: 'pointer', marginRight: '10px' },
  btn: { padding: '10px 24px', background: '#7F77DD', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  loading: { color: '#9CA3AF', fontSize: '14px' },
  empty: { color: '#9CA3AF', fontSize: '14px' },
  monthRow: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' },
  monthBtn: { padding: '7px 16px', border: '1px solid #e5e7eb', borderRadius: '8px', background: '#fff', fontSize: '13px', cursor: 'pointer', color: '#374151' },
  monthActive: { background: '#7F77DD', color: '#fff', border: '1px solid #7F77DD' },
  totalCard: { background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '12px', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  totalLabel: { fontSize: '14px', color: '#4338CA', fontWeight: '500' },
  totalVal: { fontSize: '22px', fontWeight: '700', color: '#4338CA' },
  tableWrap: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden', marginTop: '20px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#F9FAFB' },
  th: { padding: '12px 16px', fontSize: '12px', fontWeight: '600', color: '#9CA3AF', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '0.05em' },
  td: { padding: '12px 16px', fontSize: '14px', color: '#374151' },
}

export default Accounts
