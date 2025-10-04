const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorizeRoles } = require('../middlewares/auth');
const {
  createUserValidation,
  createStoreValidation,
  handleValidationErrors,
} = require('../middlewares/validation');

router.get('/stats', authenticate, authorizeRoles('admin'), adminController.getStats);
router.get('/users', authenticate, authorizeRoles('admin'), adminController.getAllUsers);
router.post('/users', authenticate, authorizeRoles('admin'), createUserValidation, handleValidationErrors, adminController.createUser);
router.delete('/users/:id', authenticate, authorizeRoles('admin'), adminController.deleteUser);
router.get('/stores', authenticate, authorizeRoles('admin'), adminController.getAllStores);
router.post('/stores', authenticate, authorizeRoles('admin'), createStoreValidation, handleValidationErrors, adminController.createStore);
router.delete('/stores/:id', authenticate, authorizeRoles('admin'), adminController.deleteStore);
router.get('/ratings', authenticate, authorizeRoles('admin'), adminController.getAllRatings);

module.exports = router;
