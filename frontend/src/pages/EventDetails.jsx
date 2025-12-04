import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

const EventDetails = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState({ text: '', rating: 5 })

  useEffect(() => {
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    try {
      const response = await api.get(`/events/${id}`)
      setEvent(response.data)
      console.log('Evento carregado:', response.data)
    } catch (error) {
      console.error('Erro ao buscar evento:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    try {
      await api.post(`/events/${id}/register`)
      alert('Inscrição realizada com sucesso!')
      fetchEvent()
    } catch (error) {
      alert(error.response?.data?.error || 'Erro ao se inscrever')
    }
  }

  const handleUnregister = async () => {
    try {
      await api.post(`/events/${id}/unregister`)
      alert('Inscrição cancelada!')
      fetchEvent()
    } catch (error) {
      alert(error.response?.data?.error || 'Erro ao cancelar inscrição')
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!user) {
      navigate('/login')
      return
    }

    try {
      await api.post(`/events/${id}/comments`, comment)
      setComment({ text: '', rating: 5 })
      fetchEvent()
    } catch (error) {
      alert(error.response?.data?.error || 'Erro ao adicionar comentário')
    }
  }

  if (loading) return <div style={styles.loading}>Carregando...</div>
  if (!event) return <div style={styles.loading}>Evento não encontrado</div>

  const isRegistered = user && event.participants.some(p => p._id === user._id)
  const isFull = event.participants.length >= event.maxParticipants

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>{event.title}</h1>
        
        <div style={styles.info}>
          <p><strong>Categoria:</strong> {event.category}</p>
          <p><strong>Local:</strong> {event.location}</p>
          <p><strong>Data:</strong> {new Date(event.date).toLocaleString('pt-BR')}</p>
          <p><strong>Organizador:</strong> {event.organizer.name}</p>
          <p><strong>Participantes:</strong> {event.participants.length}/{event.maxParticipants}</p>
        </div>

        <div style={styles.description}>
          <h3>Descrição</h3>
          <p>{event.description}</p>
        </div>

        {user && (
          <div style={styles.actions}>
            {!isRegistered ? (
              <button
                onClick={handleRegister}
                disabled={isFull}
                style={{...styles.button, ...(isFull && styles.buttonDisabled)}}
              >
                {isFull ? 'Evento Lotado' : 'Inscrever-se'}
              </button>
            ) : (
              <button onClick={handleUnregister} style={styles.buttonDanger}>
                Cancelar Inscrição
              </button>
            )}
          </div>
        )}

        <div style={styles.comments}>
          <h3>Comentários ({event.comments.length})</h3>

          {user && (
            <form onSubmit={handleAddComment} style={styles.commentForm}>
              <textarea
                value={comment.text}
                onChange={(e) => setComment({ ...comment, text: e.target.value })}
                placeholder="Deixe seu comentário..."
                required
                style={styles.textarea}
              />
              <div style={styles.ratingContainer}>
                <label>Avaliação:</label>
                <select
                  value={comment.rating}
                  onChange={(e) => setComment({ ...comment, rating: Number(e.target.value) })}
                  style={styles.select}
                >
                  {[1, 2, 3, 4, 5].map(n => (
                    <option key={n} value={n}>{'⭐'.repeat(n)}</option>
                  ))}
                </select>
              </div>
              <button type="submit" style={styles.button}>Enviar</button>
            </form>
          )}

          <div style={styles.commentList}>
            {event.comments.map((c, idx) => (
              <div key={idx} style={styles.commentItem}>
                <strong>{c.user.name}</strong>
                {c.rating && <span style={styles.rating}>{'⭐'.repeat(c.rating)}</span>}
                <p>{c.text}</p>
                <small>{new Date(c.createdAt).toLocaleString('pt-BR')}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem'
  },
  card: {
    background: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  title: {
    color: '#2c3e50',
    marginBottom: '1.5rem'
  },
  info: {
    marginBottom: '1.5rem',
    padding: '1rem',
    background: '#ecf0f1',
    borderRadius: '4px'
  },
  description: {
    marginBottom: '1.5rem'
  },
  actions: {
    marginBottom: '2rem'
  },
  button: {
    background: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer'
  },
  buttonDisabled: {
    background: '#95a5a6',
    cursor: 'not-allowed'
  },
  buttonDanger: {
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer'
  },
  comments: {
    borderTop: '2px solid #ecf0f1',
    paddingTop: '2rem'
  },
  commentForm: {
    marginTop: '1rem',
    marginBottom: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  textarea: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    minHeight: '100px',
    fontSize: '1rem',
    resize: 'vertical'
  },
  ratingContainer: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center'
  },
  select: {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px'
  },
  commentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  commentItem: {
    padding: '1rem',
    background: '#f8f9fa',
    borderRadius: '4px'
  },
  rating: {
    marginLeft: '0.5rem',
    fontSize: '0.9rem'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginTop: '3rem'
  }
}

export default EventDetails