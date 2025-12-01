import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

const AdminEvents = () => {
    const { user } = useAuth()
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [filterCategory, setFilterCategory] = useState('')

    useEffect(() => {
        fetchAllEvents()
    }, [])

    const fetchAllEvents = async () => {
        try {
            const response = await api.get('/events')
            setEvents(response.data.events)
        } catch (error) {
            console.error('Erro ao buscar eventos:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteEvent = async (eventId, eventTitle) => {
        if (!window.confirm(`Deseja realmente deletar o evento "${eventTitle}"?\n\nEsta ação não pode ser desfeita!`)) {
            return
        }

        try {
            await api.delete(`/events/${eventId}`)
            alert('Evento deletado com sucesso!')
            fetchAllEvents()
        } catch (error) {
            alert(error.response?.data?.error || 'Erro ao deletar evento')
        }
    }

    const filteredEvents = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.organizer.name.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = !filterCategory || event.category === filterCategory
        return matchesSearch && matchesCategory
    })

    const categories = [...new Set(events.map(e => e.category))]

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    if (!user || user.role !== 'admin') {
        return (
            <div style={styles.container}>
                <div style={styles.error}>
                    <h2>❌ Acesso Negado</h2>
                    <p>Apenas administradores podem acessar esta página</p>
                </div>
            </div>
        )
    }

    if (loading) {
        return <div style={styles.loading}>Carregando todos os eventos...</div>
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>🛡️ Painel Admin - Gerenciar Eventos</h1>
                <p style={styles.subtitle}>Total de eventos: {events.length}</p>
            </div>

            <div style={styles.filters}>
                <input
                    type="text"
                    placeholder="🔍 Buscar por nome do evento ou organizador..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={styles.searchInput}
                />

                <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    style={styles.filterSelect}
                >
                    <option value="">📂 Todas as categorias</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {filteredEvents.length === 0 ? (
                <div style={styles.noEvents}>
                    <p>Nenhum evento encontrado</p>
                </div>
            ) : (
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th style={styles.th}>Evento</th>
                                <th style={styles.th}>Organizador</th>
                                <th style={styles.th}>Categoria</th>
                                <th style={styles.th}>Data</th>
                                <th style={styles.th}>Inscritos</th>
                                <th style={styles.th}>Comentários</th>
                                <th style={styles.th}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEvents.map(event => (
                                <tr key={event._id} style={styles.tableRow}>
                                    <td style={styles.td}>
                                        <strong>{event.title}</strong>
                                        <br />
                                        <small style={styles.location}>📍 {event.location}</small>
                                    </td>
                                    <td style={styles.td}>
                                        {event.organizer.name}
                                        <br />
                                        <small>{event.organizer.email}</small>
                                    </td>
                                    <td style={styles.td}>
                                        <span style={styles.badge}>{event.category}</span>
                                    </td>
                                    <td style={styles.td}>
                                        <small>{formatDate(event.date)}</small>
                                    </td>
                                    <td style={styles.td}>
                                        <strong>{event.participants.length}/{event.maxParticipants}</strong>
                                        {event.participants.length === event.maxParticipants && (
                                            <span style={styles.fullBadge}>CHEIO</span>
                                        )}
                                    </td>
                                    <td style={styles.td}>
                                        <span style={styles.commentCount}>{event.comments.length}</span>
                                    </td>
                                    <td style={styles.td}>
                                        <button
                                            onClick={() => handleDeleteEvent(event._id, event.title)}
                                            style={styles.deleteButton}
                                            title="Deletar evento"
                                        >
                                            🗑️ Deletar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div style={styles.stats}>
                <div style={styles.statBox}>
                    <h4>📊 Estatísticas</h4>
                    <p>Total de eventos: <strong>{events.length}</strong></p>
                    <p>Eventos exibidos: <strong>{filteredEvents.length}</strong></p>
                    <p>Categorias únicas: <strong>{categories.length}</strong></p>
                    <p>Total de inscritos: <strong>{events.reduce((sum, e) => sum + e.participants.length, 0)}</strong></p>
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '2rem'
    },
    header: {
        marginBottom: '2rem',
        textAlign: 'center'
    },
    title: {
        color: '#2c3e50',
        fontSize: '2rem',
        marginBottom: '0.5rem'
    },
    subtitle: {
        color: '#7f8c8d',
        fontSize: '1rem'
    },
    error: {
        background: '#e74c3c',
        color: 'white',
        padding: '2rem',
        borderRadius: '8px',
        textAlign: 'center',
        marginTop: '2rem'
    },
    loading: {
        textAlign: 'center',
        fontSize: '1.2rem',
        color: '#7f8c8d',
        marginTop: '3rem'
    },
    filters: {
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
    },
    searchInput: {
        flex: 1,
        minWidth: '250px',
        padding: '0.75rem',
        border: '2px solid #3498db',
        borderRadius: '4px',
        fontSize: '1rem'
    },
    filterSelect: {
        padding: '0.75rem',
        border: '2px solid #3498db',
        borderRadius: '4px',
        fontSize: '1rem',
        minWidth: '200px',
        background: 'white',
        cursor: 'pointer'
    },
    noEvents: {
        textAlign: 'center',
        padding: '2rem',
        background: '#ecf0f1',
        borderRadius: '8px',
        color: '#7f8c8d'
    },
    tableWrapper: {
        overflowX: 'auto',
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse'
    },
    tableHeader: {
        background: '#2c3e50',
        color: 'white'
    },
    th: {
        padding: '1rem',
        textAlign: 'left',
        fontWeight: 'bold',
        borderBottom: '2px solid #ecf0f1'
    },
    tableRow: {
        borderBottom: '1px solid #ecf0f1',
        transition: 'background 0.3s'
    },
    td: {
        padding: '1rem',
        fontSize: '0.95rem'
    },
    location: {
        color: '#7f8c8d'
    },
    badge: {
        display: 'inline-block',
        background: '#3498db',
        color: 'white',
        padding: '0.25rem 0.75rem',
        borderRadius: '12px',
        fontSize: '0.85rem'
    },
    fullBadge: {
        display: 'inline-block',
        background: '#e74c3c',
        color: 'white',
        padding: '0.25rem 0.75rem',
        borderRadius: '12px',
        fontSize: '0.85rem',
        marginLeft: '0.5rem',
        fontWeight: 'bold'
    },
    commentCount: {
        background: '#ecf0f1',
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        fontWeight: 'bold'
    },
    deleteButton: {
        background: '#e74c3c',
        color: 'white',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.9rem',
        transition: 'all 0.3s'
    },
    stats: {
        marginTop: '2rem'
    },
    statBox: {
        background: 'white',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }
}

export default AdminEvents