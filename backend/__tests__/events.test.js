const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const User = require('../src/models/User');
const Event = require('../src/models/Event');

let adminToken, organizadorToken, participanteToken, organizadorId;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const admin = await request(app).post('/api/auth/register').send({
    name: 'Admin', email: 'admin@teste.com', password: 'admin123', role: 'admin'
  });
  adminToken = admin.body.token;

  const org = await request(app).post('/api/auth/register').send({
    name: 'Organizador', email: 'org@teste.com', password: 'org123', role: 'organizador'
  });
  organizadorToken = org.body.token;
  organizadorId = org.body.user._id;

  const part = await request(app).post('/api/auth/register').send({
    name: 'Participante', email: 'part@teste.com', password: 'part123', role: 'participante'
  });
  participanteToken = part.body.token;
});

afterAll(async () => {
  await User.deleteMany({});
  await Event.deleteMany({});
  await mongoose.connection.close();
});

describe('Event Tests - TDD', () => {
  describe('POST /api/events', () => {
    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('organizador deve criar evento', async () => {
      const res = await request(app).post('/api/events')
        .set('Authorization', `Bearer ${organizadorToken}`).send({
          title: 'Workshop Node.js', description: 'Aprenda Node.js do zero',
          category: 'Tecnologia', date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          location: 'Online', maxParticipants: 50
        });
      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe('Workshop Node.js');
    });

    it('participante não deve criar evento', async () => {
      const res = await request(app).post('/api/events')
        .set('Authorization', `Bearer ${participanteToken}`).send({
          title: 'Evento', description: 'Descrição com mais de dez caracteres', category: 'Teste',
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 30
        });
      expect(res.statusCode).toBe(403);
    });
  });

  describe('GET /api/events', () => {
    beforeEach(async () => {
      await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento 1', description: 'Descrição do evento numero um', category: 'Tecnologia',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 50
      });
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('deve listar eventos', async () => {
      const res = await request(app).get('/api/events');
      expect(res.statusCode).toBe(200);
      expect(res.body.events.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/events/:id', () => {
    let eventId;
    beforeEach(async () => {
      const event = await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento Detail', description: 'Descrição detalhada do evento', category: 'Tech',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 50
      });
      eventId = event.body._id;
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('deve retornar evento por ID', async () => {
      const res = await request(app).get(`/api/events/${eventId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.title).toBe('Evento Detail');
    });

    it('deve retornar erro com ID inválido', async () => {
      const res = await request(app).get(`/api/events/123`);
      expect(res.statusCode).toBe(400);
    });
  });

  describe('PUT /api/events/:id', () => {
    let eventId;
    beforeEach(async () => {
      const event = await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento Original', description: 'Descrição original do evento', category: 'Tech',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 50
      });
      eventId = event.body._id;
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('organizador deve atualizar evento', async () => {
      const res = await request(app).put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${organizadorToken}`)
        .send({ title: 'Evento Atualizado' });
      expect(res.statusCode).toBe(200);
      expect(res.body.event.title).toBe('Evento Atualizado');
    });

    it('participante não deve atualizar evento', async () => {
      const res = await request(app).put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${participanteToken}`)
        .send({ title: 'Titulo Novo' });
      expect(res.statusCode).toBe(403);
    });
  });

  describe('DELETE /api/events/:id', () => {
    let eventId;
    beforeEach(async () => {
      const event = await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento para Deletar', description: 'Descrição do evento para deletar', category: 'Tech',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 50
      });
      eventId = event.body._id;
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('organizador deve deletar evento', async () => {
      const res = await request(app).delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${organizadorToken}`);
      expect(res.statusCode).toBe(200);
    });

    it('participante não deve deletar evento', async () => {
      const res = await request(app).delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${participanteToken}`);
      expect(res.statusCode).toBe(403);
    });
  });

  describe('POST /api/events/:id/register', () => {
    let eventId;
    beforeEach(async () => {
      const event = await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento Inscrição', description: 'Descrição para inscrição', category: 'Tech',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 2
      });
      eventId = event.body._id;
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('participante deve se inscrever', async () => {
      const res = await request(app).post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${participanteToken}`);
      expect(res.statusCode).toBe(200);
    });

    it('não deve permitir inscrição duplicada', async () => {
      await request(app).post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${participanteToken}`);
      const res = await request(app).post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${participanteToken}`);
      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/events/:id/unregister', () => {
    let eventId;
    beforeEach(async () => {
      const event = await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento Desinscrição', description: 'Descrição para desinscrição', category: 'Tech',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 50
      });
      eventId = event.body._id;
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('participante deve se desinscrever', async () => {
      await request(app).post(`/api/events/${eventId}/register`)
        .set('Authorization', `Bearer ${participanteToken}`);
      
      const res = await request(app).post(`/api/events/${eventId}/unregister`)
        .set('Authorization', `Bearer ${participanteToken}`);
      expect(res.statusCode).toBe(200);
    });

    it('não deve desinscrever se não estiver inscrito', async () => {
      const res = await request(app).post(`/api/events/${eventId}/unregister`)
        .set('Authorization', `Bearer ${participanteToken}`);
      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/events/:id/comments', () => {
    let eventId;
    beforeEach(async () => {
      const event = await request(app).post('/api/events').set('Authorization', `Bearer ${organizadorToken}`).send({
        title: 'Evento Comentário', description: 'Descrição para comentário', category: 'Tech',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), location: 'Online', maxParticipants: 50
      });
      eventId = event.body._id;
    });

    afterEach(async () => {
      await Event.deleteMany({});
    });

    it('deve adicionar comentário', async () => {
      const res = await request(app).post(`/api/events/${eventId}/comments`)
        .set('Authorization', `Bearer ${participanteToken}`)
        .send({ text: 'Ótimo evento!', rating: 5 });
      expect(res.statusCode).toBe(201);
    });

    it('deve validar texto mínimo de comentário', async () => {
      const res = await request(app).post(`/api/events/${eventId}/comments`)
        .set('Authorization', `Bearer ${participanteToken}`)
        .send({ text: 'ab', rating: 5 });
      expect(res.statusCode).toBe(400);
    });
  });
});