const express = require('express');
const router = express.Router();
const ownerController = require('../controllers/ownerController');
const { authenticate, authorizeRoles } = require('../middlewares/auth');

router.get('/stores', authenticate, authorizeRoles('store_owner'), ownerController.getMyStores);
router.get('/store-ratings', authenticate, authorizeRoles('store_owner'), ownerController.getMyStoreRatings);

module.exports = router;
