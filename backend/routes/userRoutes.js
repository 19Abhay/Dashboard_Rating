const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../middlewares/auth');
const {
  ratingValidation,
  createStoreValidation,
  handleValidationErrors,
} = require('../middlewares/validation');

router.get('/stores', authenticate, userController.getStores);
router.post('/rate', authenticate, ratingValidation, handleValidationErrors, userController.rateStore);
router.post('/stores', authenticate, createStoreValidation, handleValidationErrors, userController.createStore);

module.exports = router;
