import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'participante' // padrão participante
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await register(formData.name, formData.email, formData.password, formData.role)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao cadastrar')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleRegister = () => {
    // Salvar role escolhida temporariamente antes de ir pro Google
    localStorage.setItem('pendingRole', formData.role)
    window.location.href = 'http://localhost:5000/api/auth/google'
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Cadastro</h2>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Nome Completo</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="João Silva"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="seu@email.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Senha (mínimo 6 caracteres)</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              style={styles.input}
              placeholder="••••••"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Quero me cadastrar como:</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="participante">👤 Participante</option>
              <option value="organizador">🎯 Organizador de Eventos</option>
            </select>
            <small style={styles.helpText}>
              {formData.role === 'participante' 
                ? 'Participantes podem se inscrever e participar de eventos'
                : 'Organizadores podem criar e gerenciar seus próprios eventos'}
            </small>
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>

        {/* Separador */}
        <div style={styles.divider}>
          <span style={styles.dividerText}>OU</span>
        </div>

        {/* Botão do Google */}
        <button
          type="button"
          onClick={handleGoogleRegister}
          style={styles.googleButton}
        >
          <img 
            src="https://www.google.com/favicon.ico" 
            alt="Google" 
            style={styles.googleIcon}
          />
          Cadastrar com Google
        </button>

        <p style={styles.footer}>
          Já tem conta? <Link to="/login" style={styles.link}>Faça login</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '80vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem'
  },
  card: {
    background: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px'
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
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  helpText: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
    fontStyle: 'italic'
  },
  button: {
    background: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    fontSize: '1rem',
    marginTop: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    margin: '1.5rem 0',
    textAlign: 'center'
  },
  dividerText: {
    flex: 1,
    borderBottom: '1px solid #ddd',
    lineHeight: '0.1em',
    margin: '10px 0',
    color: '#7f8c8d',
    fontSize: '0.9rem'
  },
  googleButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    width: '100%',
    padding: '0.75rem',
    background: 'white',
    border: '2px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontWeight: '500'
  },
  googleIcon: {
    width: '20px',
    height: '20px'
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.5rem',
    color: '#7f8c8d'
  },
  link: {
    color: '#3498db',
    textDecoration: 'none',
    fontWeight: '500'
  }
}

export default Register