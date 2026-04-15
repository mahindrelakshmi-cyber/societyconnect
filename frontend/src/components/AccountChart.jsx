import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#7F77DD', '#1D9E75', '#D85A30', '#378ADD', '#BA7517', '#D4537E']

const AccountChart = ({ expenses }) => {
  if (!expenses || expenses.length === 0) {
    return <p style={{ color: '#9CA3AF', textAlign: 'center' }}>No expense data available</p>
  }

  return (
    <div style={styles.wrap}>
      <div style={styles.chartBox}>
        <h4 style={styles.chartTitle}>Expense breakdown (pie)</h4>
        <ResponsiveContainer width='100%' height={260}>
          <PieChart>
            <Pie data={expenses} dataKey='amount' nameKey='category' cx='50%' cy='50%' outerRadius={90} label>
              {expenses.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.chartBox}>
        <h4 style={styles.chartTitle}>Expense breakdown (bar)</h4>
        <ResponsiveContainer width='100%' height={260}>
          <BarChart data={expenses}>
            <XAxis dataKey='category' tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
            <Bar dataKey='amount' fill='#7F77DD' radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const styles = {
  wrap: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' },
  chartBox: { background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px' },
  chartTitle: { fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '16px' },
}

export default AccountChart
