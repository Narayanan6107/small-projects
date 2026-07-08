const express = require('express');
const router = express.Router();
const {
  addProduct,
  getMyProducts,
  getAllProducts,
  deleteProduct,
} = require('../controllers/productController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Public: anyone can view all seller products
router.get('/', getAllProducts);

// Seller/Admin only
router.post('/', protect, authorizeRoles('seller', 'admin'), addProduct);
router.get('/myproducts', protect, authorizeRoles('seller', 'admin'), getMyProducts);
router.delete('/:id', protect, authorizeRoles('seller', 'admin'), deleteProduct);

module.exports = router;
