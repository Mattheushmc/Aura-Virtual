const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const User = require('../src/models/User');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await User.deleteMany({});
  await mongoose.connection.close();
});

afterEach(async () => {
  await User.deleteMany({});
});

describe('Auth Tests - TDD', () => {
  describe('POST /api/auth/register', () => {
    it('deve registrar um novo usuário participante', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'João Silva', email: 'joao@teste.com', password: 'senha123', role: 'participante'
      });
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body).toHaveProperty('refreshToken');
      expect(res.body.user.email).toBe('joao@teste.com');
    });

    it('deve retornar erro ao registrar com email duplicado', async () => {
      await request(app).post('/api/auth/register').send({
        name: 'Maria', email: 'maria@teste.com', password: 'senha123', role: 'participante'
      });
      const res = await request(app).post('/api/auth/register').send({
        name: 'Maria Silva', email: 'maria@teste.com', password: 'senha456', role: 'participante'
      });
      expect(res.statusCode).toBe(400);
    });

    it('deve validar campos obrigatórios', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Teste', email: 'email_invalido'
      });
      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('errors');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await request(app).post('/api/auth/register').send({
        name: 'Pedro', email: 'pedro@teste.com', password: 'senha123', role: 'organizador'
      });
    });

    it('deve fazer login com credenciais válidas', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'pedro@teste.com', password: 'senha123'
      });
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('token');
    });

    it('deve retornar erro com senha incorreta', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'pedro@teste.com', password: 'senha_errada'
      });
      expect(res.statusCode).toBe(401);
    });
  });

  describe('POST /api/auth/refresh', () => {
    it('deve gerar novo token com refresh token válido', async () => {
      const registerRes = await request(app).post('/api/auth/register').send({
        name: 'Ana', email: 'ana@teste.com', password: 'senha123', role: 'participante'
      });
      const res = await request(app).post('/api/auth/refresh').send({
        refreshToken: registerRes.body.refreshToken
      });
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('token');
    });

    it('deve retornar erro com refresh token inválido', async () => {
      const res = await request(app).post('/api/auth/refresh').send({
        refreshToken: 'token_invalido'
      });
      expect(res.statusCode).toBe(403);
    });
  });
});