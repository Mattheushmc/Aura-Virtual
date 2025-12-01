import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

const Home = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: '',
    location: ''
  })
  const [activeSlide, setActiveSlide] = useState(0)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  const heroSlides = [
    {
      title: 'Venha Participar',
      subtitle: 'De eventos incríveis e conhecer novas pessoas',
      description: 'Explore eventos de tecnologia, negócios, arte e muito mais. Conecte-se com comunidades que compartilham seus interesses.',
      icon: '🎯',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Crie Seus Eventos',
      subtitle: 'Compartilhe suas ideias com o mundo',
      description: 'Organize workshops, conferências, meetups e celebrações. Transforme suas visões em realidade com nossa plataforma.',
      icon: '✨',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Conecte-se',
      subtitle: 'Com profissionais e entusiastas',
      description: 'Expanda sua rede, faça parcerias e cresça pessoalmente. Cada evento é uma oportunidade de novas conexões.',
      icon: '🤝',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Descubra Experiências',
      subtitle: 'Viva momentos memoráveis',
      description: 'De workshops educacionais a festas inesquecíveis. Cada evento traz algo especial e único para você descobrir.',
      icon: '🌟',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ]

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetchEvents()
  }, [filters])

  const fetchEvents = async () => {
    try {
      const params = {}
      if (filters.category) params.category = filters.category
      if (filters.location) params.location = filters.location
      
      const response = await api.get('/events', { params })
      setEvents(response.data.events)
    } catch (error) {
      console.error('Erro ao buscar eventos:', error)
    } finally {
      setLoading(false)
    }
  }

  const currentSlide = heroSlides[activeSlide]

  const getResponsiveHeroContainer = () => ({
    ...styles.heroContainer,
    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
    gap: isMobile ? '2rem' : '4rem',
    padding: isMobile ? '1rem' : '0'
  })

  const getResponsiveMainText = () => ({
    ...styles.mainText,
    fontSize: isMobile ? '2rem' : '3.5rem'
  })

  const getResponsiveSubtitleText = () => ({
    ...styles.subtitleText,
    fontSize: isMobile ? '1.3rem' : '1.75rem'
  })

  const getResponsiveHeroDescription = () => ({
    ...styles.heroDescription,
    fontSize: isMobile ? '1rem' : '1.1rem'
  })

  const getResponsiveCtas = () => ({
    ...styles.ctas,
    gap: isMobile ? '1rem' : '1.5rem',
    flexDirection: isMobile ? 'column' : 'row'
  })

  const getResponsiveCtaPrimary = () => ({
    ...styles.ctaPrimary,
    padding: isMobile ? '12px 32px' : '14px 40px',
    fontSize: isMobile ? '0.95rem' : '1rem',
    width: isMobile ? '100%' : 'auto',
    textAlign: 'center'
  })

  const getResponsiveHeroRight = () => ({
    ...styles.heroRight,
    display: isMobile ? 'none' : 'flex'
  })

  const getResponsiveFilterContainer = () => ({
    ...styles.filterContainer,
    gap: isMobile ? '0.75rem' : '1rem',
    flexDirection: isMobile ? 'column' : 'row'
  })

  const getResponsiveFilterInput = () => ({
    ...styles.filterInput,
    flex: isMobile ? '1 0 100%' : '1',
    minWidth: isMobile ? '100%' : '250px'
  })

  const getResponsiveGrid = () => ({
    ...styles.grid,
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: isMobile ? '1.5rem' : '2rem'
  })

  return (
    <div style={styles.pageWrapper}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={getResponsiveHeroContainer()}>
          {/* Left Side - Text Content */}
          <div style={{...styles.heroLeft, animation: `slideInLeft 0.8s ease-out`}}>
            <div style={styles.iconWrapper}>
              <span style={styles.icon}>{currentSlide.icon}</span>
            </div>

            <h1 style={styles.heroTitle}>
              <span style={{...getResponsiveMainText(), animation: `fadeInScale 0.6s ease-out`}}>{currentSlide.title}</span>
              <span style={{...getResponsiveSubtitleText(), animation: `fadeInScale 0.6s ease-out 0.1s backwards`}}>{currentSlide.subtitle}</span>
            </h1>

            <p style={{...getResponsiveHeroDescription(), animation: `fadeInScale 0.6s ease-out 0.2s backwards`}}>
              {currentSlide.description}
            </p>

            <div style={getResponsiveCtas()}>
              <Link to="/" style={{...getResponsiveCtaPrimary(), background: currentSlide.gradient}}>
                Explorar Agora
              </Link>
              <Link to="/register" style={{...styles.ctaSecondary, width: isMobile ? '100%' : 'auto', textAlign: 'center'}}>
                Começar Agora →
              </Link>
            </div>

            {/* Slide Indicators */}
            <div style={styles.indicators}>
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  style={{
                    ...styles.indicator,
                    ...(index === activeSlide && styles.indicatorActive)
                  }}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Visual */}
          <div style={getResponsiveHeroRight()}>
            <div style={{...styles.heroVisual, background: currentSlide.gradient, animation: `slideInRight 0.8s ease-out`}}>
              <div style={styles.visualContent}>
                <div style={styles.floatingCard1}>
                  <span>📅</span>
                  <p>Próximos Eventos</p>
                </div>
                <div style={styles.floatingCard2}>
                  <span>👥</span>
                  <p>{events.length} Participantes</p>
                </div>
                <div style={styles.floatingCard3}>
                  <span>⭐</span>
                  <p>Altamente Avaliado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section style={styles.filterSection}>
        <div style={getResponsiveFilterContainer()}>
          <input
            type="text"
            placeholder="🔍 Buscar categoria..."
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            style={getResponsiveFilterInput()}
          />
          <input
            type="text"
            placeholder="📍 Buscar local..."
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            style={getResponsiveFilterInput()}
          />
        </div>
      </section>

      {/* Loading State */}
      {loading && (
        <div style={styles.loadingContainer}>
          <div style={styles.loadingSpinner}></div>
          <p style={styles.loadingText}>Carregando eventos...</p>
        </div>
      )}

      {/* Events Grid */}
      {!loading && (
        <section style={styles.eventsSection}>
          <div style={styles.eventsContainer}>
            {events.length === 0 ? (
              <div style={styles.noEvents}>
                <p style={styles.noEventsText}>✨ Nenhum evento encontrado</p>
              </div>
            ) : (
              <div style={getResponsiveGrid()}>
                {events.map((event, index) => (
                  <EventCard key={event._id} event={event} index={index} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

const EventCard = ({ event, index }) => {
  const [isHovered, setIsHovered] = useState(false)

  const formatDate = (date) => {
    const d = new Date(date)
    return {
      day: d.getDate(),
      month: d.toLocaleString('pt-BR', { month: 'short' }),
      time: d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    }
  }

  const dateInfo = formatDate(event.date)

  // CORREÇÃO APLICADA AQUI:
  // Usar Optional Chaining (?.length) para acessar o comprimento do array 'participants'.
  // Se 'event.participants' for undefined ou null, 'event.participants?.length' retornará undefined.
  // O operador Nullish Coalescing (?? 0) então substitui 'undefined' por '0'.
  const participantCount = event.participants?.length ?? 0
  const commentCount = event.comments?.length ?? 0 // Aplicado também para comments

  const isFull = participantCount >= event.maxParticipants

  return (
    <a href={`/events/${event._id}`} style={{ textDecoration: 'none' }}>
      <div
        style={{
          ...styles.card,
          ...(isHovered && styles.cardHovered),
          animationDelay: `${index * 0.1}s`
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div style={{
          ...styles.cardGradient,
          background: getGradientByCategory(event.category)
        }}></div>

        <div style={styles.dateBadge}>
          <div style={styles.dateDay}>{dateInfo.day}</div>
          <div style={styles.dateMonth}>{dateInfo.month}</div>
        </div>

        {isFull && <div style={styles.fullBadge}>LOTADO</div>}

        <div style={styles.cardContent}>
          <div style={styles.categoryBadge}>{event.category}</div>
          
          <h3 style={styles.eventTitle}>{event.title}</h3>
          
          <p style={styles.eventLocation}>📍 {event.location}</p>

          <div style={styles.eventStats}>
            <div style={styles.stat}>
              <span style={styles.statLabel}>Participantes</span>
              <span style={styles.statValue}>
                {/* Usando participantCount corrigido */}
                {participantCount}/{event.maxParticipants}
              </span>
            </div>
            <div style={styles.stat}>
              <span style={styles.statLabel}>Avaliações</span>
              {/* Usando commentCount corrigido */}
              <span style={styles.statValue}>{commentCount}</span>
            </div>
          </div>

          <div style={styles.progressBar}>
            <div 
              style={{
                ...styles.progressFill,
                // Usando participantCount corrigido
                width: `${(participantCount / event.maxParticipants) * 100}%`
              }}
            ></div>
          </div>

          <button style={styles.ctaButton}>
            Ver Evento →
          </button>
        </div>
      </div>
    </a>
  )
}

const getGradientByCategory = (category) => {
  const gradients = {
    Tecnologia: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    Negócios: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    Educação: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    Arte: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    Esportes: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    Saúde: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    default: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  }
  return gradients[category] || gradients.default
}

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    background: '#ffffff',
    overflow: 'hidden'
  },
  
  hero: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    position: 'relative',
    overflow: 'hidden'
  },
  heroContainer: {
    maxWidth: '1400px',
    width: '100%',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center'
  },
  
  heroLeft: {
    zIndex: 2,
    animation: 'fadeIn 0.8s ease-out'
  },
  iconWrapper: {
    fontSize: '4rem',
    marginBottom: '1.5rem',
    animation: 'bounce 2s ease-in-out infinite'
  },
  icon: {
    display: 'inline-block'
  },
  heroTitle: {
    marginBottom: '2rem'
  },
  mainText: {
    fontSize: '3.5rem',
    fontWeight: '900',
    color: '#000',
    lineHeight: '1.1',
    letterSpacing: '-1px',
    display: 'block',
    marginBottom: '0.5rem'
  },
  subtitleText: {
    fontSize: '1.75rem',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'block'
  },
  heroDescription: {
    fontSize: '1.1rem',
    color: '#666',
    lineHeight: '1.8',
    marginBottom: '3rem',
    maxWidth: '500px'
  },
  
  ctas: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
    marginBottom: '3rem',
    flexWrap: 'wrap'
  },
  ctaPrimary: {
    padding: '14px 40px',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
    display: 'inline-block'
  },
  ctaSecondary: {
    padding: '14px 40px',
    background: 'transparent',
    color: '#000',
    textDecoration: 'none',
    border: '2px solid #000',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    display: 'inline-block',
    cursor: 'pointer'
  },

  indicators: {
    display: 'flex',
    gap: '0.75rem'
  },
  indicator: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: '#e5e5e5',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  indicatorActive: {
    background: '#667eea',
    width: '30px',
    borderRadius: '5px'
  },

  heroRight: {
    perspective: '1000px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '500px'
  },
  heroVisual: {
    width: '90%',
    height: '100%',
    maxWidth: '450px',
    borderRadius: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
    animation: 'float 3s ease-in-out infinite'
  },
  visualContent: {
    position: 'relative',
    width: '100%',
    height: '100%'
  },
  floatingCard1: {
    position: 'absolute',
    top: '40px',
    left: '30px',
    background: 'white',
    padding: '16px 20px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    animation: 'float1 4s ease-in-out infinite',
    fontSize: '0.9rem'
  },
  floatingCard2: {
    position: 'absolute',
    bottom: '50px',
    right: '30px',
    background: 'white',
    padding: '16px 20px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    animation: 'float2 4s ease-in-out infinite',
    fontSize: '0.9rem'
  },
  floatingCard3: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: 'white',
    padding: '16px 20px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    animation: 'float3 4s ease-in-out infinite',
    fontSize: '0.9rem'
  },

  filterSection: {
    padding: '4rem 2rem',
    background: '#f9f9f9'
  },
  filterContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  },
  filterInput: {
    flex: 1,
    minWidth: '250px',
    padding: '1rem',
    border: '2px solid #e5e5e5',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    outline: 'none'
  },

  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '400px'
  },
  loadingSpinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #e5e5e5',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  loadingText: {
    marginTop: '1.5rem',
    fontSize: '1.1rem',
    color: '#999',
    fontWeight: '500'
  },

  eventsSection: {
    padding: '4rem 2rem'
  },
  eventsContainer: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem'
  },
  
  noEvents: {
    padding: '60px 20px',
    textAlign: 'center'
  },
  noEventsText: {
    fontSize: '1.5rem',
    color: '#999'
  },

  card: {
    position: 'relative',
    borderRadius: '20px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.5s cubic-bezier(0.23, 1, 0.320, 1)',
    transform: 'translateY(0)',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  },
  cardHovered: {
    transform: 'translateY(-12px)',
    boxShadow: '0 30px 60px rgba(0, 0, 0, 0.2)'
  },
  cardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '200px'
  },

  dateBadge: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'white',
    borderRadius: '12px',
    padding: '12px 16px',
    textAlign: 'center',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    zIndex: 10
  },
  dateDay: {
    fontSize: '1.5rem',
    fontWeight: '900',
    color: '#000'
  },
  dateMonth: {
    fontSize: '0.75rem',
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase'
  },

  fullBadge: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: '#e74c3c',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '0.75rem',
    fontWeight: '700',
    zIndex: 10,
    textTransform: 'uppercase'
  },

  cardContent: {
    padding: '160px 24px 24px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },
  categoryBadge: {
    display: 'inline-block',
    background: 'rgba(102, 126, 234, 0.1)',
    color: '#667eea',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    width: 'fit-content',
    marginBottom: '12px'
  },
  eventTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#000',
    marginBottom: '8px',
    lineHeight: '1.3'
  },
  eventLocation: {
    fontSize: '0.95rem',
    color: '#666',
    marginBottom: '16px'
  },

  eventStats: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingBottom: '16px',
    borderBottom: '1px solid #e5e5e5',
    marginBottom: '16px'
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#999',
    fontWeight: '600',
    textTransform: 'uppercase'
  },
  statValue: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#667eea'
  },

  progressBar: {
    height: '4px',
    background: '#e5e5e5',
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '16px'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'width 0.6s ease-out'
  },

  ctaButton: {
    marginTop: 'auto',
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontWeight: '700',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)'
  }
}

export default Home