import logoImage from '../assets/AuraVirtualIconB.png'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import AccessibilityToggle from '../components/AccessibilityToggle'



const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.container}>

          {/* Logo */}
          <Link to="/" style={styles.logo}>
            <img
              src={logoImage}
              alt="Aura Virtual"
              style={styles.logoImage}
            />
            <span style={styles.logoText}>Aura Virtual</span>
          </Link>

          {/* Desktop Menu */}
          <div style={styles.menuDesktop}>
            <Link to="/" style={styles.navLink}>Explorar</Link>
            <AccessibilityToggle />

            {user ? (
              <>
                {(user.role === 'admin' || user.role === 'organizador') && (
                  <>
                    <Link to="/create-event" style={styles.navLink}>+ Criar</Link>
                    <Link to="/my-events" style={styles.navLink}>Meus Eventos</Link>
                  </>
                )}

                {user.role === 'admin' && (
                  <>
                    <Link to="/dashboard" style={styles.navLink}>Dashboard</Link>
                    <Link to="/admin/events" style={styles.navLinkAdmin}>
                      ⚙️ Admin
                    </Link>
                    
                  </>
                )}

                <div style={styles.userMenu}>
                  <span style={styles.userName}>👤 {user.name}</span>
                  <div style={styles.roleTag}>{user.role}</div>
                  <button onClick={handleLogout} style={styles.logoutBtn}>
                    Sair
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" style={styles.navLink}>Login</Link>
                <Link to="/register" style={styles.ctaButton}>
                  Cadastrar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            style={styles.mobileMenuBtn}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
            Explorar
          </Link>

          {user ? (
            <>
              {(user.role === 'admin' || user.role === 'organizador') && (
                <>
                  <Link to="/create-event" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    + Criar Evento
                  </Link>
                  <Link to="/my-events" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    Meus Eventos
                  </Link>
                </>
              )}

              {user.role === 'admin' && (
                <>
                  <Link to="/dashboard" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <Link to="/admin/events" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                    ⚙️ Gerenciar Eventos
                  </Link>
                </>
              )}

              <div style={styles.mobileUserInfo}>
                <span>{user.name}</span>
                <span style={styles.mobileBadge}>{user.role}</span>
              </div>

              <button onClick={handleLogout} style={styles.mobileLogoutBtn}>
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" style={styles.mobileCtaButton} onClick={() => setIsMenuOpen(false)}>
                Cadastrar
              </Link>
            </>
          )}
        </div>
      )}
    </>
  )
}

const styles = {
  nav: {
    background: '#ffffff',
    boxShadow: '0 5px 10px rgba(0, 0, 0, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backdropFilter: 'blur(10px)',
    backgroundColor: 'rgba(255, 255, 255, 0.95)'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 2rem',
    height: '70px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    fontWeight: '800',
    fontSize: '1.5rem',
    color: '#000',
    transition: 'transform 0.3s ease',
    cursor: 'pointer'
  },
  logoIcon: {
    fontSize: '2rem'
  },
  logoText: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },

  menuDesktop: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem'
    
  },
  navLink: {
    textDecoration: 'none',
    color: '#666',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    position: 'relative',
    padding: '0.5rem 0'
  },
  navLinkAdmin: {
    textDecoration: 'none',
    color: '#f39c12',
    fontWeight: '700',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    position: 'relative',
    padding: '0.5rem 0',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },

  userMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    paddingLeft: '1rem',
    borderLeft: '2px solid #e5e5e5'
  },
  userName: {
    fontWeight: '600',
    color: '#000'
  },
  roleTag: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  logoutBtn: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '8px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '0.9rem',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
  },

  ctaButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    textDecoration: 'none',
    padding: '10px 24px',
    borderRadius: '8px',
    fontWeight: '700',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
    display: 'inline-block'
  },

  mobileMenuBtn: {
    display: 'none',
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#000'
  },
  mobileMenu: {
    display: 'none',
    position: 'absolute',
    top: '70px',
    left: 0,
    right: 0,
    background: 'white',
    flexDirection: 'column',
    padding: '1.5rem',
    gap: '1rem',
    borderBottom: '1px solid #e5e5e5',
    animation: 'slideDown 0.3s ease-out'
  },
  mobileLink: {
    textDecoration: 'none',
    color: '#666',
    fontWeight: '600',
    padding: '0.75rem',
    borderRadius: '8px',
    transition: 'all 0.3s ease'
  },
  mobileUserInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    background: '#f5f5f5',
    borderRadius: '8px',
    marginTop: '1rem'
  },
  mobileBadge: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '700'
  },
  mobileLogoutBtn: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '1rem'
  },
  mobileCtaButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    textDecoration: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: '1rem'
  },

  logoImage: {
    height: '40px',
    width: '40px',
    objectFit: 'contain'
  }

}

export default Navbar