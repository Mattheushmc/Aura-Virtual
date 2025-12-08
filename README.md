# Sistema de Gerenciamento de Eventos Online #

# 📋 Informações do Projeto

Aluno: Matheus Henrique Machado Cavalcanti

Disciplina: Backend

Data de Entrega: [09/12/2025]

# 📝 Descrição do Projeto

Sistema completo para criação, gerenciamento e participação em eventos online ou presenciais. A aplicação oferece funcionalidades para administradores gerenciarem o sistema, organizadores criarem eventos e participantes se inscreverem e avaliarem eventos.

Recursos Principais

✅ CRUD completo de eventos

✅ Sistema de inscrição e cancelamento em eventos

✅ Listagem com filtros (categoria, data, busca)

✅ Sistema de comentários e avaliações

✅ Painel do organizador com dashboard

✅ Controle de três tipos de usuários (Admin, Organizador, Participante)

✅ Autenticação JWT + OAuth2 Google

✅ Testes automatizados com Jest


# 🛠️ Tecnologias Utilizadas

Backend:

Node.js v18+

Express.js ^4.18.2 - Framework web

MongoDB com Mongoose ^8.0.0 - Banco de dados

JWT (jsonwebtoken ^9.0.2) - Autenticação

Passport + Google OAuth2 - Autenticação social

bcryptjs ^2.4.3 - Hash de senhas

express-validator ^7.0.1 - Validação de dados

CORS ^2.8.5 - Controle de origem

Testes:

Jest ^29.7.0 - Framework de testes

Supertest ^6.3.3 - Testes de API

Nodemon ^3.0.1 - Desenvolvimento

Frontend:

React 18

Vite

React Router DOM

Axios

# 👥 Tipos de Usuários

1. Admin

Gerencia todos os eventos e usuários

Pode deletar qualquer evento

Pode gerenciar permissões de usuários

Acesso total ao sistema

2. Organizador

Cria e edita seus próprios eventos

Visualiza dashboard com inscrições

Acompanha participantes confirmados

Pode cancelar seus eventos

3. Participante

Se inscreve em eventos

Cancela inscrições

Adiciona comentários e avaliações

Visualiza eventos disponíveis

# 🔐 Autenticação

O sistema implementa 3 tipos de autenticação:

1. JWT (Token Bearer)

bash

POST /api/auth/register

POST /api/auth/login

POST /api/auth/refresh

2. OAuth2 - Google

Login social via Google

Integração com Passport.js

3. Github

# 📦 Instalação

Pré-requisitos

Node.js v18+

MongoDB rodando localmente ou em cluster

Credenciais Google OAuth2 (opcional)

Passo 1: Clonar o repositório

bash

git clone https://github.com/seu-usuario/evento-online-backend.git

cd evento-online-backend

Passo 2: Instalar dependências

bash

npm install

Passo 3: Configurar variáveis de ambiente

Criar arquivo .env na raiz do projeto:

dotenv

PORT=5000
MONGO_URI=mongodb+srv://seu_usuario:sua_senha@cluster.mongodb.net/eventos?retryWrites=true&w=majority

JWT_SECRET=sua_chave_secreta_super_segura_aqui_12345678901234567890

JWT_REFRESH_SECRET=sua_chave_refresh_super_segura_aqui_12345678901234567890

NODE_ENV=development

GOOGLE_CLIENT_ID=seu_client_id.apps.googleusercontent.com

GOOGLE_CLIENT_SECRET=seu_client_secret

FRONTEND_URL=http://localhost:3000

Passo 4: Executar o servidor

bash

# Modo desenvolvimento (com hot-reload)

npm run dev

# Modo produção

npm start

O servidor estará rodando em http://localhost:5000

# 🧪 Testes

Rodar todos os testes

bash

npm test

Rodar testes de um arquivo específico

bash

npm test -- __tests__/auth.test.js

npm test -- __tests__/events.test.js

Rodar testes com cobertura

bash

npm test -- --coverage

Cobertura de Testes

✅ Auth: Register, Login, Refresh Token

✅ Events: CRUD, Inscrição, Comentários

✅ Autorização: Verificação de permissões por role

✅ Validação: Campos obrigatórios, formato de dados

# 🚀 API Endpoints

Autenticação
http
POST /api/auth/register
{
  "name": "João Silva",
  "email": "joao@exemplo.com",
  "password": "senha123",
  "role": "participante"
}

POST /api/auth/login
{
  "email": "joao@exemplo.com",
  "password": "senha123"
}

POST /api/auth/refresh
{
  "refreshToken": "token_aqui"
}

GET /api/auth/profile
Headers: Authorization: Bearer {token}
Eventos
http
POST /api/events (Admin, Organizador)
{
  "title": "Workshop Node.js",
  "description": "Aprenda Node.js do zero",
  "category": "Tecnologia",
  "date": "2025-12-20T10:00:00Z",
  "location": "Online",
  "maxParticipants": 50
}

GET /api/events
GET /api/events?category=Tecnologia
GET /api/events?search=Workshop

GET /api/events/:id

PUT /api/events/:id (Organizador, Admin)

DELETE /api/events/:id (Organizador, Admin)

POST /api/events/:id/register (Participante)

POST /api/events/:id/unregister (Participante)

POST /api/events/:id/comments (Participante)
{
  "text": "Ótimo evento!",
  "rating": 5
}

GET /api/events/organizer/dashboard (Organizador)

# 📁 Estrutura do Projeto
```
backend/
├── src/
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Inscription.js
│   │   └── Comment.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── eventController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── eventRoutes.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── validationMiddleware.js
│   ├── config/
│   │   ├── database.js
│   │   └── passport.js
│   └── app.js
├── __tests__/
│   ├── auth.test.js
│   └── events.test.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── server.js

✅ Checklist de Requisitos
✅ Node.js no backend
✅ Dois tipos de autenticação (JWT + OAuth2 Google)
✅ Três tipos de usuários (Admin, Organizador, Participante)
✅ Autorização baseada em roles
✅ Validação de dados (express-validator)
✅ TDD com Jest e Supertest
✅ Conexão com MongoDB via Mongoose
✅ API RESTful completa
✅ Código no GitHub
✅ README documentado
```

# 🔧 Configuração do Banco de Dados

MongoDB Atlas (Cloud)
Criar conta em mongodb.com/cloud/atlas
Criar um cluster
Gerar URI de conexão
Adicionar IP permitido (ou 0.0.0.0 para desenvolvimento)
Copiar URI para .env
MongoDB Local
bash
# Instalar MongoDB
# Iniciar mongod
mongod

# URI local
MONGO_URI=mongodb://localhost:27017/eventos

# 📚 Exemplos de Uso

1. Registrar novo usuário

javascript

const response = await axios.post('http://localhost:5000/api/auth/register', {
  name: 'João Silva',
  email: 'joao@exemplo.com',
  password: 'senha123',
  role: 'participante'
});

const token = response.data.token;

2. Criar evento (Organizador)

javascript

const response = await axios.post(
  'http://localhost:5000/api/events',
  {
    title: 'Workshop Node.js',
    description: 'Aprenda Node.js do zero',
    category: 'Tecnologia',
    date: '2025-12-20T10:00:00Z',
    location: 'Online',
    maxParticipants: 50
  },
  {
    headers: { Authorization: `Bearer ${token}` }
  }
);

3. Inscrever em evento (Participante)

javascript
await axios.post(
  'http://localhost:5000/api/events/{eventId}/register',
  {},
  {
    headers: { Authorization: `Bearer ${token}` }
  }
);

# 🐛 Troubleshooting

Erro: "MONGO_URI não definido"
Verificar se .env existe na raiz do projeto
Verificar se MONGO_URI está corretamente configurada
Erro: "Porta 5000 já em uso"
bash

# Linux/Mac

lsof -i :5000
kill -9 <PID>

# Windows

netstat -ano | findstr :5000
taskkill /PID <PID> /F
Testes falhando
bash

# Limpar cache e reinstalar

rm -rf node_modules package-lock.json

npm install

npm test

# 📖 Documentação Adicional

Express.js

MongoDB

Mongoose

JWT

Jest

# 👨‍💻 Autor

Nome do Aluno: [Matheus Henrique]

Email: [Mattheushmc@hotmail.com]

GitHub: [https://github.com/Mattheushmc]

# 📄 Licença

Este projeto está sob licença ISC.

Última atualização: [08/12/2025]

