import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const CreateEvent = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    date: '',
    location: '',
    maxParticipants: ''
  })
  const [showCustomCategory, setShowCustomCategory] = useState(false)
  const [customCategory, setCustomCategory] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const predefinedCategories = [
    'Tecnologia',
    'Negócios',
    'Educação',
    'Arte',
    'Esportes',
    'Saúde',
    'Música',
    'Gastronomia',
    'Turismo',
    'Desenvolvimento Pessoal'
  ]

  const locations = [
    'Online',
    'Rio Branco, Acre',
    'Maceió, Alagoas',
    'Macapá, Amapá',
    'Manaus, Amazonas',
    'Salvador, Bahia',
    'Fortaleza, Ceará',
    'Brasília, Distrito Federal',
    'Vitória, Espírito Santo',
    'Goiânia, Goiás',
    'São Luís, Maranhão',
    'Cuiabá, Mato Grosso',
    'Campo Grande, Mato Grosso do Sul',
    'Belo Horizonte, Minas Gerais',
    'Belém, Pará',
    'João Pessoa, Paraíba',
    'Curitiba, Paraná',
    'Recife, Pernambuco',
    'Teresina, Piauí',
    'Rio de Janeiro, Rio de Janeiro',
    'Natal, Rio Grande do Norte',
    'Porto Alegre, Rio Grande do Sul',
    'Porto Velho, Rondônia',
    'Boa Vista, Roraima',
    'Florianópolis, Santa Catarina',
    'São Paulo, São Paulo',
    'Aracaju, Sergipe',
    'Palmas, Tocantins'
  ]

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    if (value === 'custom') {
      setShowCustomCategory(true)
      setFormData({ ...formData, category: '' })
    } else {
      setShowCustomCategory(false)
      setFormData({ ...formData, category: value })
      setCustomCategory('')
    }
  }

  const handleCustomCategoryChange = (e) => {
    const value = e.target.value
    setCustomCategory(value)
    setFormData({ ...formData, category: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await api.post('/events', formData)
      alert('Evento criado com sucesso!')
      navigate('/my-events')
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao criar evento')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Criar Novo Evento</h2>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Título *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Nome do seu evento"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Descrição *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              style={{...styles.input, minHeight: '100px', resize: 'vertical'}}
              placeholder="Descreva detalhadamente seu evento"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Categoria *</label>
            <select
              value={showCustomCategory ? 'custom' : formData.category}
              onChange={handleCategoryChange}
              required
              style={styles.input}
            >
              <option value="">📂 Selecione uma categoria</option>
              {predefinedCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="custom">✏️ Criar categoria personalizada</option>
            </select>
          </div>

          {showCustomCategory && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Nome da Categoria Personalizada *</label>
              <input
                type="text"
                value={customCategory}
                onChange={handleCustomCategoryChange}
                required
                style={styles.input}
                placeholder="Ex: Workshop, Conferência, Meetup..."
              />
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Data e Hora *</label>
            <input
              type="datetime-local"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Local *</label>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              style={styles.input}
            >
              <option value="">📍 Selecione um local</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Máximo de Participantes *</label>
            <input
              type="number"
              name="maxParticipants"
              value={formData.maxParticipants}
              onChange={handleChange}
              required
              min="1"
              style={styles.input}
              placeholder="Ex: 50"
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Criando...' : 'Criar Evento'}
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '600px',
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
    textAlign: 'center',
    marginBottom: '1.5rem',
    color: '#2c3e50'
  },
  error: {
    background: '#e74c3c',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    textAlign: 'center'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  label: {
    fontWeight: '500',
    color: '#2c3e50'
  },
  input: {
    padding: '0.75rem',
    border: '2px solid #e5e5e5',
    borderRadius: '6px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s ease',
    outline: 'none'
  },
  button: {
    background: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '0.85rem',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }
}

export default CreateEvent