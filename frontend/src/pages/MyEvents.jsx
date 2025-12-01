import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

const MyEvents = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMyEvents()
  }, [])

  const fetchMyEvents = async () => {
    try {
      const response = await api.get('/events/my-events')
      setEvents(response.data.events)
    } catch (error) {
      console.error('Erro ao buscar eventos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Deseja realmente deletar este evento?')) return

    try {
      await api.delete(`/events/${id}`)
      alert('Evento deletado!')
      fetchMyEvents()
    } catch (error) {
      alert(error.response?.data?.error || 'Erro ao deletar evento')
    }
  }

  if (loading) return <div style={styles.loading}>Carregando...</div>

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Meus Eventos</h1>
        <Link to="/create-event" style={styles.createButton}>
          ➕ Novo Evento
        </Link>
      </div>

      {events.length === 0 ? (
        <div style={styles.empty}>
          <p>Você ainda não criou nenhum evento</p>
          <Link to="/create-event" style={styles.button}>
            Criar Primeiro Evento
          </Link>
        </div>
      ) : (
        <div style={styles.grid}>
          {events.map(event => (
            <div key={event._id} style={styles.card}>
              <h3 style={styles.eventTitle}>{event.title}</h3>
              <p style={styles.category}>📂 {event.category}</p>
              
              <div style={styles.stats}>
                <span>👥 {event.participants.length}/{event.maxParticipants} inscritos</span>
                <span>💬 {event.comments.length} comentários</span>
              </div>

              <p style={styles.date}>
                📅 {new Date(event.date).toLocaleString('pt-BR')}
              </p>

              <div style={styles.participants}>
                <strong>Participantes:</strong>
                {event.participants.length === 0 ? (
                  <p style={styles.noParticipants}>Nenhum participante ainda</p>
                ) : (
                  <ul style={styles.participantList}>
                    {event.participants.slice(0, 5).map(p => (
                      <li key={p._id}>{p.name} ({p.email})</li>
                    ))}
                    {event.participants.length > 5 && (
                      <li>... e mais {event.participants.length - 5}</li>
                    )}
                  </ul>
                )}
              </div>

              <div style={styles.actions}>
                <Link to={`/events/${event._id}`} style={styles.viewButton}>
                  Ver Detalhes
                </Link>
                <button
                  onClick={() => handleDelete(event._id)}
                  style={styles.deleteButton}
                >
                  Deletar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  title: {
    color: '#2c3e50'
  },
  createButton: {
    background: '#27ae60',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    textDecoration: 'none'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginTop: '3rem'
  },
  empty: {
    textAlign: 'center',
    marginTop: '3rem'
  },
  button: {
    display: 'inline-block',
    background: '#3498db',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    textDecoration: 'none',
    marginTop: '1rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  eventTitle: {
    color: '#2c3e50',
    marginBottom: '0.5rem'
  },
  category: {
    color: '#7f8c8d',
    fontSize: '0.9rem',
    marginBottom: '1rem'
  },
  stats: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    color: '#555',
    marginBottom: '0.5rem'
  },
  date: {
    fontSize: '0.9rem',
    color: '#555',
    marginBottom: '1rem'
  },
  participants: {
    marginTop: '1rem',
    padding: '1rem',
    background: '#f8f9fa',
    borderRadius: '4px',
    fontSize: '0.9rem'
  },
  noParticipants: {
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginTop: '0.5rem'
  },
  participantList: {
    marginTop: '0.5rem',
    marginLeft: '1rem'
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem'
  },
  viewButton: {
    flex: 1,
    background: '#3498db',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '4px',
    textDecoration: 'none',
    textAlign: 'center'
  },
  deleteButton: {
    flex: 1,
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer'
  }
}

export default MyEvents