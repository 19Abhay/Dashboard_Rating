const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middlewares/auth');
const {
  signupValidation,
  loginValidation,
  changePasswordValidation,
  handleValidationErrors,
} = require('../middlewares/validation');

router.post('/signup', signupValidation, handleValidationErrors, authController.signup);
router.post('/login', loginValidation, handleValidationErrors, authController.login);
router.post('/logout', authenticate, authController.logout);
router.put('/change-password', authenticate, changePasswordValidation, handleValidationErrors, authController.changePassword);

module.exports = router;
