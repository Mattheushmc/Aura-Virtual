import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';

const GoogleCallback = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const token = searchParams.get('token');
        const refreshToken = searchParams.get('refreshToken');
        const userParam = searchParams.get('user');

        console.log('🔍 Token recebido:', token);
        console.log('🔍 User recebido:', userParam);

        if (token && refreshToken && userParam) {
            try {
                // Decodificar dados do usuário
                const user = JSON.parse(decodeURIComponent(userParam));

                // Salvar no localStorage
                localStorage.setItem('token', token);
                localStorage.setItem('refreshToken', refreshToken);
                localStorage.setItem('user', JSON.stringify(user));

                // Configurar header do axios
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                console.log('✅ Login com Google realizado!');

                // Redirecionar e recarregar
                setTimeout(() => {
                    navigate('/');
                    window.location.reload();
                }, 100);
            } catch (error) {
                console.error('❌ Erro ao processar dados:', error);
                navigate('/login');
            }
        } else {
            console.error('❌ Dados incompletos recebidos');
            navigate('/login');
        }
    }, [navigate, searchParams]);

    return (
        <div style={styles.container}>
            <h2>🔄 Autenticando com Google...</h2>
            <p>Aguarde um momento...</p>
        </div>
    );
};

const styles = {
    container: {
        textAlign: 'center',
        marginTop: '5rem',
        color: '#2c3e50'
    }
};

export default GoogleCallback;