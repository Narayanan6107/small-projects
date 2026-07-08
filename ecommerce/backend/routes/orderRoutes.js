const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/orders          -> place a new order (protected)
// GET  /api/orders/myorders -> get logged-in user's orders (protected)
router.route('/').post(protect, createOrder);
router.route('/myorders').get(protect, getMyOrders);

module.exports = router;
