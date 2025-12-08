import { useState } from 'react'
import { Settings } from 'lucide-react'

const AccessibilityToggle = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [fontSize, setFontSize] = useState(100)
    const [contrast, setContrast] = useState(false)
    const [dyslexiaFont, setDyslexiaFont] = useState(false)
    const [screenReader, setScreenReader] = useState(false)
    const [focusIndicator, setFocusIndicator] = useState(false)
    const [animationsReduced, setAnimationsReduced] = useState(false)

    const handleFontSizeChange = (size) => {
        setFontSize(size)
        document.documentElement.style.fontSize = size + '%'
        localStorage.setItem('fontSize', size)
    }

    const handleContrastToggle = () => {
        const newContrast = !contrast
        setContrast(newContrast)
        if (newContrast) {
            document.body.style.filter = 'contrast(1.5)'
            document.body.style.backgroundColor = '#000'
            document.body.style.color = '#fff'
        } else {
            document.body.style.filter = 'none'
            document.body.style.backgroundColor = ''
            document.body.style.color = ''
        }
        localStorage.setItem('contrast', newContrast)
    }

    const handleDyslexiaToggle = () => {
        const newDyslexia = !dyslexiaFont
        setDyslexiaFont(newDyslexia)
        if (newDyslexia) {
            document.body.style.fontFamily = '"Comic Sans MS", "OpenDyslexic", cursive'
            document.body.style.letterSpacing = '0.15em'
            document.body.style.lineHeight = '1.8'
        } else {
            document.body.style.fontFamily = ''
            document.body.style.letterSpacing = ''
            document.body.style.lineHeight = ''
        }
        localStorage.setItem('dyslexiaFont', newDyslexia)
    }

    const handleScreenReaderToggle = () => {
        const newScreenReader = !screenReader
        setScreenReader(newScreenReader)
        if (newScreenReader) {
            // Ativa anúncios para leitores de tela
            document.body.setAttribute('role', 'application')
            document.querySelectorAll('a, button').forEach(el => {
                if (!el.getAttribute('aria-label')) {
                    el.setAttribute('aria-label', el.textContent || el.innerText)
                }
            })
            announceToScreenReader('Modo leitor de tela ativado')
        }
        localStorage.setItem('screenReader', newScreenReader)
    }

    const handleFocusIndicatorToggle = () => {
        const newFocus = !focusIndicator
        setFocusIndicator(newFocus)
        if (newFocus) {
            const style = document.createElement('style')
            style.id = 'focus-indicator-style'
            style.textContent = `
        *:focus {
          outline: 4px solid #ffd700 !important;
          outline-offset: 2px !important;
          box-shadow: 0 0 0 4px rgba(255, 215, 0, 0.3) !important;
        }
        button:focus, a:focus {
          background-color: rgba(255, 215, 0, 0.2) !important;
        }
      `
            document.head.appendChild(style)
        } else {
            const style = document.getElementById('focus-indicator-style')
            if (style) style.remove()
        }
        localStorage.setItem('focusIndicator', newFocus)
    }

    const handleAnimationsToggle = () => {
        const newAnimations = !animationsReduced
        setAnimationsReduced(newAnimations)
        if (newAnimations) {
            const style = document.createElement('style')
            style.id = 'reduce-animations-style'
            style.textContent = `
        * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
      `
            document.head.appendChild(style)
        } else {
            const style = document.getElementById('reduce-animations-style')
            if (style) style.remove()
        }
        localStorage.setItem('animationsReduced', newAnimations)
    }

    const announceToScreenReader = (message) => {
        const announcement = document.createElement('div')
        announcement.setAttribute('role', 'status')
        announcement.setAttribute('aria-live', 'polite')
        announcement.style.position = 'absolute'
        announcement.style.left = '-10000px'
        announcement.textContent = message
        document.body.appendChild(announcement)
        setTimeout(() => announcement.remove(), 1000)
    }

    const resetAll = () => {
        setFontSize(100)
        setContrast(false)
        setDyslexiaFont(false)
        setScreenReader(false)
        setFocusIndicator(false)
        setAnimationsReduced(false)
        handleFontSizeChange(100)
        handleContrastToggle()
        handleDyslexiaToggle()
        handleScreenReaderToggle()
        handleFocusIndicatorToggle()
        handleAnimationsToggle()
        localStorage.removeItem('fontSize')
        localStorage.removeItem('contrast')
        localStorage.removeItem('dyslexiaFont')
        localStorage.removeItem('screenReader')
        localStorage.removeItem('focusIndicator')
        localStorage.removeItem('animationsReduced')
        announceToScreenReader('Acessibilidade resetada')
    }

    return (
        <div style={styles.container}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={styles.button}
                title="Acessibilidade"
                aria-label="Abrir menu de acessibilidade"
            >
                <Settings size={20} />
            </button>

            {isOpen && (
                <div style={styles.menu}>
                    <h3 style={styles.title}>♿ Acessibilidade</h3>

                    {/* Tamanho da fonte */}
                    <div style={styles.section}>
                        <label style={styles.label}>📝 Tamanho da Fonte</label>
                        <div style={styles.controls}>
                            <button
                                onClick={() => handleFontSizeChange(80)}
                                style={{
                                    ...styles.sizeBtn,
                                    ...(fontSize === 80 && styles.sizeActive)
                                }}
                                aria-label="Diminuir tamanho da fonte"
                            >
                                A-
                            </button>
                            <span style={styles.sizeValue}>{fontSize}%</span>
                            <button
                                onClick={() => handleFontSizeChange(120)}
                                style={{
                                    ...styles.sizeBtn,
                                    ...(fontSize === 120 && styles.sizeActive)
                                }}
                                aria-label="Aumentar tamanho da fonte"
                            >
                                A+
                            </button>
                        </div>
                    </div>

                    {/* Contraste Alto */}
                    <div style={styles.section}>
                        <label style={styles.label}>
                            <input
                                type="checkbox"
                                checked={contrast}
                                onChange={handleContrastToggle}
                                style={styles.checkbox}
                                aria-label="Ativar contraste alto"
                            />
                            👁️ Contraste Alto
                        </label>
                    </div>

                    {/* Fonte para Dislexia */}
                    <div style={styles.section}>
                        <label style={styles.label}>
                            <input
                                type="checkbox"
                                checked={dyslexiaFont}
                                onChange={handleDyslexiaToggle}
                                style={styles.checkbox}
                                aria-label="Ativar fonte para dislexia"
                            />
                            📖 Fonte para Dislexia
                        </label>
                    </div>

                    {/* Leitor de Tela */}
                    <div style={styles.section}>
                        <label style={styles.label}>
                            <input
                                type="checkbox"
                                checked={screenReader}
                                onChange={handleScreenReaderToggle}
                                style={styles.checkbox}
                                aria-label="Ativar suporte a leitor de tela"
                            />
                            🔊 Leitor de Tela
                        </label>
                    </div>

                    {/* Indicador de Foco */}
                    <div style={styles.section}>
                        <label style={styles.label}>
                            <input
                                type="checkbox"
                                checked={focusIndicator}
                                onChange={handleFocusIndicatorToggle}
                                style={styles.checkbox}
                                aria-label="Ativar indicador de foco realçado"
                            />
                            ⭐ Foco Realçado
                        </label>
                    </div>

                    {/* Reduzir Animações */}
                    <div style={styles.section}>
                        <label style={styles.label}>
                            <input
                                type="checkbox"
                                checked={animationsReduced}
                                onChange={handleAnimationsToggle}
                                style={styles.checkbox}
                                aria-label="Reduzir animações"
                            />
                            🚫 Reduzir Animações
                        </label>
                    </div>

                    {/* Reset */}
                    <button
                        onClick={resetAll}
                        style={styles.resetBtn}
                        aria-label="Resetar todas as configurações de acessibilidade"
                    >
                        🔄 Resetar Acessibilidade
                    </button>
                </div>
            )}
        </div>
    )
}

const styles = {
    container: {
        position: 'relative'
    },
    button: {
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        color: '#667eea'
    },
    menu: {
        position: 'absolute',
        top: '50px',
        right: 0,
        background: 'white',
        border: '2px solid #667eea',
        borderRadius: '12px',
        padding: '1.5rem',
        minWidth: '300px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        zIndex: 1000,
        maxHeight: '500px',
        overflowY: 'auto'
    },
    title: {
        margin: '0 0 1.5rem 0',
        color: '#2c3e50',
        fontSize: '1.1rem',
        fontWeight: '700'
    },
    section: {
        marginBottom: '1.5rem',
        paddingBottom: '1.5rem',
        borderBottom: '1px solid #e5e5e5'
    },
    label: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontWeight: '600',
        color: '#2c3e50',
        cursor: 'pointer',
        fontSize: '0.95rem'
    },
    checkbox: {
        cursor: 'pointer',
        width: '18px',
        height: '18px'
    },
    controls: {
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'center',
        marginTop: '0.75rem'
    },
    sizeBtn: {
        background: '#f5f5f5',
        border: '1px solid #e5e5e5',
        padding: '0.5rem 0.75rem',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '700',
        transition: 'all 0.3s ease'
    },
    sizeActive: {
        background: '#667eea',
        color: 'white',
        borderColor: '#667eea'
    },
    sizeValue: {
        flex: 1,
        textAlign: 'center',
        fontWeight: '600',
        color: '#666'
    },
    resetBtn: {
        width: '100%',
        padding: '0.75rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    }
}

export default AccessibilityToggle