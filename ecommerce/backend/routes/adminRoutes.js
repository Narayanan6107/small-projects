const express = require('express');
const router = express.Router();
const {
  getStats,
  getAllUsers,
  updateUserRole,
  getAllOrders,
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// All admin routes: must be logged in AND have role 'admin'
router.get('/stats',            protect, authorizeRoles('admin'), getStats);
router.get('/users',            protect, authorizeRoles('admin'), getAllUsers);
router.put('/users/:id/role',   protect, authorizeRoles('admin'), updateUserRole);
router.get('/orders',           protect, authorizeRoles('admin'), getAllOrders);

module.exports = router;
