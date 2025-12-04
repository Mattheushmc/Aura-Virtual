const Event = require('../models/Event');
const Inscription = require('../models/Inscription');
const Comment = require('../models/Comment');
const mongoose = require('mongoose');

exports.createEvent = async (req, res) => {
  try {
    const { title, description, category, date, location, maxParticipants } = req.body;

    const newEvent = new Event({
      title,
      description,
      category,
      date,
      location,
      maxParticipants,
      organizer: req.user._id
    });

    await newEvent.save();
    await newEvent.populate('organizer', 'name email');

    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const { category, date, search } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: 'i' };
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 1);
      filter.date = { $gte: startDate, $lt: endDate };
    }

    const events = await Event.find(filter)
      .populate('organizer', 'name email')
      .sort({ date: 1 });

    res.status(200).json({
      count: events.length,
      events
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const event = await Event.findById(id)
      .populate('organizer', 'name email')
      .populate('participants', 'name email');

    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    const comments = await Comment.find({ event: id })
      .populate('user', 'name email');

    res.status(200).json({
      ...event.toObject(),
      comments
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, date, location, maxParticipants } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    let event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Apenas o organizador pode editar este evento' });
    }

    event = await Event.findByIdAndUpdate(
      id,
      { title, description, category, date, location, maxParticipants },
      { new: true }
    ).populate('organizer', 'name email');

    res.status(200).json({
      message: 'Evento atualizado com sucesso',
      event
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Apenas o organizador pode deletar este evento' });
    }

    await Event.findByIdAndDelete(id);
    await Inscription.deleteMany({ event: id });
    await Comment.deleteMany({ event: id });

    res.status(200).json({ message: 'Evento deletado com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.registerEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    let inscription = await Inscription.findOne({ event: id, user: userId, status: 'confirmada' });

    if (inscription) {
      return res.status(400).json({ error: 'Você já está inscrito neste evento' });
    }

    await Inscription.deleteOne({ event: id, user: userId, status: 'cancelada' });

    if (event.participants.length >= event.maxParticipants) {
      return res.status(400).json({ error: 'Evento cheio, não há mais vagas' });
    }

    inscription = new Inscription({
      user: userId,
      event: id,
      status: 'confirmada'
    });

    await inscription.save();

    event.participants.push(userId);
    await event.save();

    res.status(200).json({
      message: 'Inscrito com sucesso no evento',
      inscription
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.unregisterEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    const inscription = await Inscription.findOne({ event: id, user: userId });

    if (!inscription) {
      return res.status(400).json({ error: 'Você não está inscrito neste evento' });
    }

    inscription.status = 'cancelada';
    inscription.canceledAt = new Date();
    await inscription.save();

    event.participants = event.participants.filter(p => p.toString() !== userId.toString());
    await event.save();

    res.status(200).json({
      message: 'Inscrição cancelada com sucesso',
      event
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text, rating } = req.body;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ error: 'Evento não encontrado' });
    }

    const comment = new Comment({
      event: id,
      user: userId,
      text,
      rating
    });

    await comment.save();
    await comment.populate('user', 'name email');

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOrganizerDashboard = async (req, res) => {
  try {
    const organizerId = req.user._id;

    const events = await Event.find({ organizer: organizerId })
      .populate('participants', 'name email');

    const inscriptions = await Inscription.find()
      .populate('event')
      .populate('user', 'name email');

    const totalEvents = events.length;
    const totalParticipants = events.reduce((sum, event) => sum + event.participants.length, 0);

    res.status(200).json({
      totalEvents,
      totalParticipants,
      events,
      inscriptions: inscriptions.filter(i =>
        events.some(e => e._id.toString() === i.event._id.toString())
      )
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserEvents = async (req, res) => {
  try {
    const userId = req.user._id;

    const events = await Event.find({ organizer: userId })
      .populate('organizer', 'name email')
      .populate('participants', 'name email')
      .populate('comments');

    res.status(200).json({
      events
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};