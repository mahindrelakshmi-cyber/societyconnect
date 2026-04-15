const statusColors = {
  Pending: { background: '#FEF3C7', color: '#92400E' },
  'In Progress': { background: '#DBEAFE', color: '#1E40AF' },
  Resolved: { background: '#D1FAE5', color: '#065F46' },
}

const ComplaintCard = ({ complaint }) => {
  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <span style={styles.title}>{complaint.title}</span>
        <span style={{ ...styles.status, ...statusColors[complaint.status] }}>
          {complaint.status}
        </span>
      </div>
      <p style={styles.desc}>{complaint.description}</p>
      <div style={styles.bottom}>
        <span style={styles.tag}>{complaint.category}</span>
        <span style={styles.date}>
          {new Date(complaint.createdAt).toLocaleDateString('en-IN')}
        </span>
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px',
    padding: '16px', marginBottom: '12px',
  },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  title: { fontWeight: '600', fontSize: '15px', color: '#111' },
  status: { fontSize: '12px', padding: '3px 10px', borderRadius: '99px', fontWeight: '500' },
  desc: { fontSize: '13px', color: '#666', marginBottom: '12px', lineHeight: '1.5' },
  bottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  tag: {
    fontSize: '12px', padding: '2px 10px', borderRadius: '6px',
    background: '#F3F4F6', color: '#374151',
  },
  date: { fontSize: '12px', color: '#9CA3AF' },
}

export default ComplaintCard
