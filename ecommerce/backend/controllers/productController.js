const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc   Add a new product
// @route  POST /api/products
// @access Private — Seller & Admin only
const addProduct = asyncHandler(async (req, res) => {
  const { title, price, description, category, image, stock } = req.body;

  const product = await Product.create({
    seller: req.user._id,
    title,
    price,
    description,
    category,
    image: image || 'https://placehold.co/300x300?text=Product',
    stock: stock || 0,
  });

  res.status(201).json(product);
});

// @desc   Get products listed by the logged-in seller
// @route  GET /api/products/myproducts
// @access Private — Seller & Admin only
const getMyProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ seller: req.user._id }).sort({ createdAt: -1 });
  res.json(products);
});

// @desc   Get ALL seller products (for home page / public listing)
// @route  GET /api/products
// @access Public
const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({})
    .populate('seller', 'name email')
    .sort({ createdAt: -1 });
  res.json(products);
});

// @desc   Delete a product
// @route  DELETE /api/products/:id
// @access Private — Seller (own) or Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Sellers can only delete their OWN products; admins can delete any
  if (
    product.seller.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403);
    throw new Error('Not authorized to delete this product');
  }

  await product.deleteOne();
  res.json({ message: 'Product removed successfully' });
});

module.exports = { addProduct, getMyProducts, getAllProducts, deleteProduct };
