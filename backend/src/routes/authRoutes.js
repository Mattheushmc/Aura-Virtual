const express = require('express');
const { body } = require('express-validator');
const passport = require('passport');
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

const registerValidations = [
  body('name')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório')
    .isLength({ min: 3 }).withMessage('Nome deve ter no mínimo 3 caracteres'),
  body('email')
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres'),
  body('role')
    .optional()
    .isIn(['admin', 'organizador', 'participante'])
    .withMessage('Role inválido')
];

const loginValidations = [
  body('email')
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Senha é obrigatória')
];

const refreshValidations = [
  body('refreshToken')
    .notEmpty().withMessage('Refresh token é obrigatório')
];

router.post('/register', registerValidations, validate, authController.register);
router.post('/login', loginValidations, validate, authController.login);
router.post('/refresh', refreshValidations, validate, authController.refreshToken);
router.get('/profile', protect, authController.getProfile);

router.get('/google', 
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    try {
      const token = authController.generateToken(req.user._id);
      const refreshToken = authController.generateRefreshToken(req.user._id);
      
      const userQuery = encodeURIComponent(JSON.stringify({
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
      }));
      
      res.redirect(`${process.env.FRONTEND_URL}/auth/google?token=${token}&refreshToken=${refreshToken}&user=${userQuery}`);
    } catch (error) {
      console.error('Erro no callback:', error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
    }
  }
);

router.get('/github',
  passport.authenticate('github', { scope: ['user:email'] })
);

router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  (req, res) => {
    try {
      const token = authController.generateToken(req.user._id);
      const refreshToken = authController.generateRefreshToken(req.user._id);
      
      const userQuery = encodeURIComponent(JSON.stringify({
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
      }));
      
      res.redirect(`${process.env.FRONTEND_URL}/auth/github?token=${token}&refreshToken=${refreshToken}&user=${userQuery}`);
    } catch (error) {
      console.error('Erro no callback:', error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
    }
  }
);

module.exports = router;