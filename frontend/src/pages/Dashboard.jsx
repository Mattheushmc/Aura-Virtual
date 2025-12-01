import { useState, useEffect } from 'react'
import api from '../services/api'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    users: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [usersRes, eventsRes] = await Promise.all([
        api.get('/users'),
        api.get('/events')
      ])

      setStats({
        totalUsers: usersRes.data.total,
        totalEvents: eventsRes.data.total,
        users: usersRes.data.users
      })
    } catch (error) {
      console.error('Erro ao buscar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={styles.loading}>Carregando...</div>

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard Admin</h1>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3>Total de Usuários</h3>
          <p style={styles.statNumber}>{stats.totalUsers}</p>
        </div>
        
        <div style={styles.statCard}>
          <h3>Total de Eventos</h3>
          <p style={styles.statNumber}>{stats.totalEvents}</p>
        </div>
      </div>

      <div style={styles.section}>
        <h2>Usuários Cadastrados</h2>
        <div style={styles.table}>
          <div style={styles.tableHeader}>
            <span>Nome</span>
            <span>Email</span>
            <span>Tipo</span>
          </div>
          {stats.users.map(user => (
            <div key={user._id} style={styles.tableRow}>
              <span>{user.name}</span>
              <span>{user.email}</span>
              <span style={styles.badge}>{user.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  title: {
    color: '#2c3e50',
    marginBottom: '2rem',
    textAlign: 'center'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginTop: '3rem'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem'
  },
  statCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#3498db',
    margin: '1rem 0'
  },
  section: {
    background: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  table: {
    marginTop: '1rem'
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 150px',
    gap: '1rem',
    padding: '1rem',
    background: '#ecf0f1',
    borderRadius: '4px',
    fontWeight: 'bold'
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 150px',
    gap: '1rem',
    padding: '1rem',
    borderBottom: '1px solid #ecf0f1',
    alignItems: 'center'
  },
  badge: {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    background: '#3498db',
    color: 'white',
    borderRadius: '12px',
    fontSize: '0.85rem',
    textAlign: 'center'
  }
}

export default Dashboard