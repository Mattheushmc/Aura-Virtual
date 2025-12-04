const express = require('express');
const { body, param } = require('express-validator');
const eventController = require('../controllers/eventController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

const createEventValidations = [
  body('title')
    .trim()
    .notEmpty().withMessage('Título é obrigatório')
    .isLength({ min: 5 }).withMessage('Título deve ter no mínimo 5 caracteres'),
  body('description')
    .trim()
    .notEmpty().withMessage('Descrição é obrigatória')
    .isLength({ min: 10 }).withMessage('Descrição deve ter no mínimo 10 caracteres'),
  body('category')
    .trim()
    .notEmpty().withMessage('Categoria é obrigatória'),
  body('date')
    .isISO8601().withMessage('Data inválida')
    .custom(value => {
      if (new Date(value) <= new Date()) {
        throw new Error('Data do evento deve ser no futuro');
      }
      return true;
    }),
  body('location')
    .trim()
    .notEmpty().withMessage('Local é obrigatório'),
  body('maxParticipants')
    .isInt({ min: 1 }).withMessage('Máximo de participantes deve ser no mínimo 1')
];

const updateEventValidations = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 5 }).withMessage('Título deve ter no mínimo 5 caracteres'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10 }).withMessage('Descrição deve ter no mínimo 10 caracteres'),
  body('category')
    .optional()
    .trim(),
  body('date')
    .optional()
    .isISO8601().withMessage('Data inválida')
    .custom(value => {
      if (new Date(value) <= new Date()) {
        throw new Error('Data do evento deve ser no futuro');
      }
      return true;
    }),
  body('location')
    .optional()
    .trim(),
  body('maxParticipants')
    .optional()
    .isInt({ min: 1 }).withMessage('Máximo de participantes deve ser no mínimo 1')
];

const commentValidations = [
  body('text')
    .trim()
    .notEmpty().withMessage('Texto do comentário é obrigatório')
    .isLength({ min: 3 }).withMessage('Comentário deve ter no mínimo 3 caracteres'),
  body('rating')
    .optional()
    .isInt({ min: 1, max: 5 }).withMessage('Rating deve estar entre 1 e 5')
];

const idValidation = [
  param('id')
    .matches(/^[0-9a-fA-F]{24}$/).withMessage('ID inválido')
];

router.post(
  '/',
  protect,
  authorize('organizador', 'admin'),
  createEventValidations,
  validate,
  eventController.createEvent
);

router.get('/', eventController.getEvents);

router.get(
  '/my-events',
  protect,
  eventController.getUserEvents
);

router.get(
  '/organizer/dashboard',
  protect,
  authorize('organizador', 'admin'),
  eventController.getOrganizerDashboard
);

router.get(
  '/:id',
  idValidation,
  validate,
  eventController.getEventById
);

router.put(
  '/:id',
  protect,
  idValidation,
  updateEventValidations,
  validate,
  eventController.updateEvent
);

router.delete(
  '/:id',
  protect,
  idValidation,
  validate,
  eventController.deleteEvent
);

router.post(
  '/:id/register',
  protect,
  authorize('participante', 'admin'),
  idValidation,
  validate,
  eventController.registerEvent
);

router.post(
  '/:id/unregister',
  protect,
  idValidation,
  validate,
  eventController.unregisterEvent
);

router.post(
  '/:id/comments',
  protect,
  idValidation,
  commentValidations,
  validate,
  eventController.addComment
);
module.exports = router;