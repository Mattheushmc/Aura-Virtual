import { Link } from 'react-router-dom'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer style={styles.footer}>

            <div style={styles.container}>

                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Aura Virtual</h4>
                    <ul style={styles.list}>
                        <li><a href="#about" style={styles.link}>Sobre Nós</a></li>
                        <li><a href="#careers" style={styles.link}>Carreiras</a></li>
                        <li><a href="#press" style={styles.link}>Imprensa</a></li>
                        <li><a href="#blog" style={styles.link}>Blog</a></li>
                    </ul>
                </div>

                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Produtos</h4>
                    <ul style={styles.list}>
                        <li><a href="#explore" style={styles.link}>Explorar Eventos</a></li>
                        <li><a href="#create" style={styles.link}>Criar Evento</a></li>
                        <li><a href="#organize" style={styles.link}>Para Organizadores</a></li>
                        <li><a href="#pricing" style={styles.link}>Preços</a></li>
                    </ul>
                </div>

                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Suporte</h4>
                    <ul style={styles.list}>
                        <li><a href="#help" style={styles.link}>Central de Ajuda</a></li>
                        <li><a href="#contact" style={styles.link}>Contato</a></li>
                        <li><a href="#faq" style={styles.link}>Perguntas Frequentes</a></li>
                        <li><a href="#status" style={styles.link}>Status do Sistema</a></li>
                    </ul>
                </div>

                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Desenvolvedores</h4>
                    <ul style={styles.list}>
                        <li><a href="#api" style={styles.link}>Documentação API</a></li>
                        <li><a href="#sdk" style={styles.link}>SDK</a></li>
                        <li><a href="#github" style={styles.link}>GitHub</a></li>
                        <li><a href="#community" style={styles.link}>Comunidade</a></li>
                    </ul>
                </div>

                <div style={styles.column}>
                    <h4 style={styles.columnTitle}>Siga-nos</h4>
                    <ul style={styles.list}>
                        <li><a href="#twitter" style={styles.link}>Twitter</a></li>
                        <li><a href="#instagram" style={styles.link}>Instagram</a></li>
                        <li><a href="#linkedin" style={styles.link}>LinkedIn</a></li>
                        <li><a href="#facebook" style={styles.link}>Facebook</a></li>
                    </ul>
                </div>
            </div>

            <div style={styles.divider}></div>

            <div style={styles.bottomContainer}>
                <div style={styles.left}>
                    <p style={styles.copyright}>
                        Copyright © {currentYear} Aura Virtual Inc. Todos os direitos reservados.
                    </p>
                </div>

                <div style={styles.right}>
                    <a href="#privacy" style={styles.bottomLink}>Política de Privacidade</a>
                    <span style={styles.separator}>|</span>
                    <a href="#terms" style={styles.bottomLink}>Termos de Serviço</a>
                    <span style={styles.separator}>|</span>
                    <a href="#cookies" style={styles.bottomLink}>Cookies</a>
                    <span style={styles.separator}>|</span>
                    <a href="#legal" style={styles.bottomLink}>Avisos Legais</a>
                </div>
            </div>

            <div style={styles.backToTop}>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={styles.backToTopButton}
                >
                    ↑ Voltar ao topo
                </button>
            </div>
        </footer>
    )
}

const styles = {
    footer: {
        background: '#f5f5f7',
        borderTop: '1px solid #e5e5e5',
        padding: '3rem 0 1rem',
        marginTop: '4rem'
    },

    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 2rem 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '2rem'
    },

    column: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    },

    columnTitle: {
        fontSize: '0.85rem',
        fontWeight: '700',
        color: '#000',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '0.5rem'
    },

    list: {
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
    },

    link: {
        fontSize: '0.85rem',
        color: '#666',
        textDecoration: 'none',
        transition: 'color 0.3s ease',
        cursor: 'pointer'
    },

    divider: {
        maxWidth: '1400px',
        margin: '2rem auto',
        padding: '0 2rem',
        height: '1px',
        background: '#e5e5e5'
    },

    bottomContainer: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
    },

    left: {
        flex: 1
    },

    copyright: {
        fontSize: '0.8rem',
        color: '#999',
        margin: 0
    },

    right: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        flexWrap: 'wrap'
    },

    bottomLink: {
        fontSize: '0.8rem',
        color: '#666',
        textDecoration: 'none',
        transition: 'color 0.3s ease',
        cursor: 'pointer'
    },

    separator: {
        color: '#e5e5e5'
    },

    backToTop: {
        maxWidth: '1400px',
        margin: '1rem auto 0',
        padding: '1rem 2rem',
        textAlign: 'center',
        borderTop: '1px solid #e5e5e5'
    },

    backToTopButton: {
        background: 'transparent',
        border: 'none',
        color: '#667eea',
        fontSize: '0.85rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        padding: '0.5rem 1rem'
    }
}

export default Footer