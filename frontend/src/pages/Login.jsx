import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginType, setLoginType] = useState('email')
  const [role, setRole] = useState('participante')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { login } = useAuth()

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError('')
      }, 10000)

      return () => clearTimeout(timer)
    }
  }, [error])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      console.log('Tentativa de Login por Email/Senha:', { email, role })

      // Chama a função de login do contexto
      await login(email, password)
      
      console.log('Login realizado com sucesso!')
      navigate('/dashboard')
    } catch (err) {
      console.error('Erro no login:', err)
      const errorMessage = err.response?.data?.error || 'Erro ao fazer login. Verifique suas credenciais.'
      setError(errorMessage)
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/api/auth/google'
  }

  const handleGithubLogin = () => {
    window.location.href = 'http://localhost:5000/api/auth/github'
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        {error && (
          <div style={styles.errorBox}>
            <span style={styles.errorIcon}>⚠️</span>
            <div style={styles.errorContent}>
              <strong style={styles.errorTitle}>Aviso do Sistema / Erro</strong>
              <p style={styles.errorMessage}>{error}</p>
            </div>
            <button
              onClick={() => setError('')}
              style={styles.closeButton}
              aria-label="Fechar mensagem de erro"
            >
              ✕
            </button>
          </div>
        )}

        <div style={styles.tabs}>
          <button
            type="button"
            onClick={() => setLoginType('email')}
            style={{
              ...styles.tab,
              ...(loginType === 'email' && styles.tabActive)
            }}
            disabled={loading}
          >
            📧 Email e Senha
          </button>
          <button
            type="button"
            onClick={() => setLoginType('google')}
            style={{
              ...styles.tab,
              ...(loginType === 'google' && styles.tabActive)
            }}
            disabled={loading}
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              style={styles.googleIconTab}
            />
            Google
          </button>
          <button
            type="button"
            onClick={() => setLoginType('github')}
            style={{
              ...styles.tab,
              ...(loginType === 'github' && styles.tabActive)
            }}
            disabled={loading}
          >
            <span style={{ fontSize: '1.2rem' }}>🙋</span> GitHub
          </button>
        </div>

        {loginType === 'email' && (
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  ...styles.input,
                  ...(error && styles.inputError)
                }}
                placeholder="seu@email.com"
                disabled={loading}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  ...styles.input,
                  ...(error && styles.inputError)
                }}
                placeholder="••••••"
                minLength={6}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.button,
                ...(loading && styles.buttonDisabled)
              }}
            >
              {loading ? (
                <>
                  <span style={styles.spinner}>⌛</span> Autenticando...
                </>
              ) : (
                'Entrar'
              )}
            </button>
          </form>
        )}

        {loginType === 'google' && (
          <div style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Entrar como:</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={styles.input}
                disabled={loading}
              >
                <option value="participante">👤 Participante</option>
                <option value="organizador">🎯 Organizador</option>
              </select>
              <small style={styles.helpText}>
                {role === 'participante'
                  ? 'Participe de eventos e interaja com a comunidade'
                  : 'Crie e gerencie seus próprios eventos'}
              </small>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              style={{
                ...styles.googleButton,
                ...(loading && styles.buttonDisabled)
              }}
            >
              {loading ? (
                <>
                  <span style={styles.spinner}>⌛</span> Autenticando...
                </>
              ) : (
                <>
                  <img
                    src="https://www.google.com/favicon.ico"
                    alt="Google"
                    style={styles.googleIcon}
                  />
                  Entrar com Google
                </>
              )}
            </button>
          </div>
        )}

        {loginType === 'github' && (
          <div style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Entrar como:</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={styles.input}
                disabled={loading}
              >
                <option value="participante">👤 Participante</option>
                <option value="organizador">🎯 Organizador</option>
              </select>
              <small style={styles.helpText}>
                {role === 'participante'
                  ? 'Participe de eventos e interaja com a comunidade'
                  : 'Crie e gerencie seus próprios eventos'}
              </small>
            </div>

            <button
              type="button"
              onClick={handleGithubLogin}
              disabled={loading}
              style={{
                ...styles.githubButton,
                ...(loading && styles.buttonDisabled)
              }}
            >
              {loading ? (
                <>
                  <span style={styles.spinner}>⌛</span> Autenticando...
                </>
              ) : (
                <>
                  <span style={styles.githubIcon}>🙋</span>
                  Entrar com GitHub
                </>
              )}
            </button>
          </div>
        )}

        <p style={styles.footer}>
          Não possui uma conta? <Link to="/register" style={styles.link}>Cadastre-se</Link>
        </p>
      </div>
    </div>
  )
}

const socialButtonBase = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.75rem',
  width: '100%',
  padding: '0.85rem',
  border: '2px solid #e0e0e0',
  borderRadius: '6px',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s',
  marginTop: '0.5rem'
}

const styles = {
  container: {
    minHeight: '80vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    background: '#f5f5f5'
  },
  card: {
    background: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '420px'
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
    color: '#2c3e50',
    fontSize: '1.8rem'
  },
  errorBox: {
    position: 'relative',
    display: 'flex',
    gap: '0.75rem',
    background: '#fff5f5',
    border: '2px solid #e74c3c',
    borderRadius: '6px',
    padding: '1rem 2.5rem 1rem 1rem',
    marginBottom: '1.5rem',
    animation: 'shake 0.5s',
    minHeight: '60px'
  },
  errorIcon: {
    fontSize: '1.5rem',
    flexShrink: 0,
    marginTop: '2px'
  },
  errorContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem'
  },
  errorTitle: {
    color: '#c0392b',
    fontSize: '0.95rem',
    display: 'block'
  },
  errorMessage: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#c0392b',
    lineHeight: '1.4'
  },
  closeButton: {
    position: 'absolute',
    top: '0.5rem',
    right: '0.5rem',
    background: 'transparent',
    border: 'none',
    color: '#c0392b',
    fontSize: '1.4rem',
    cursor: 'pointer',
    padding: '0.25rem 0.5rem',
    lineHeight: 1,
    borderRadius: '4px',
    transition: 'all 0.2s',
    fontWeight: 'bold',
    width: '28px',
    height: '28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  tabs: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '0.5rem',
    marginBottom: '1.5rem'
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem',
    background: '#f5f5f5',
    border: '2px solid #e0e0e0',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '500',
    color: '#7f8c8d',
    transition: 'all 0.3s'
  },
  tabActive: {
    background: '#667eea',
    color: 'white',
    borderColor: '#667eea'
  },
  googleIconTab: {
    width: '18px',
    height: '18px'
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
    fontWeight: '600',
    color: '#2c3e50',
    fontSize: '0.95rem'
  },
  input: {
    padding: '0.75rem',
    border: '2px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '1rem',
    transition: 'all 0.3s',
    outline: 'none'
  },
  inputError: {
    borderColor: '#e74c3c',
    background: '#fff5f5'
  },
  helpText: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginTop: '0.25rem'
  },
  button: {
    background: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.85rem',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem'
  },
  buttonDisabled: {
    background: '#95a5a6',
    cursor: 'not-allowed',
    opacity: 0.7
  },
  spinner: {
    animation: 'spin 1s linear infinite'
  },
  googleButton: {
    background: 'white',
    color: '#2c3e50',
    ...socialButtonBase,
  },
  googleIcon: {
    width: '20px',
    height: '20px'
  },
  githubButton: {
    background: '#24292E',
    color: 'white',
    border: 'none',
    ...socialButtonBase,
  },
  githubIcon: {
    fontSize: '1.2rem'
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.5rem',
    color: '#7f8c8d',
    fontSize: '0.9rem'
  },
  link: {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '600'
  }
}

const styleSheet = document.createElement('style')
styleSheet.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  button:has([aria-label="Fechar mensagem de erro"]):hover {
    background: rgba(231, 76, 60, 0.15) !important;
  }
`
document.head.appendChild(styleSheet)

export default Login