const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc   Get platform-wide stats
// @route  GET /api/admin/stats
// @access Private — Admin only
const getStats = asyncHandler(async (req, res) => {
  const totalUsers   = await User.countDocuments();
  const totalOrders  = await Order.countDocuments();
  const totalProducts = await Product.countDocuments();

  // Sum up all order totals to get platform revenue
  const revenueResult = await Order.aggregate([
    { $group: { _id: null, total: { $sum: '$totalPrice' } } },
  ]);
  const totalRevenue = revenueResult[0]?.total || 0;

  res.json({ totalUsers, totalOrders, totalProducts, totalRevenue });
});

// @desc   Get all users
// @route  GET /api/admin/users
// @access Private — Admin only
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

// @desc   Update a user's role
// @route  PUT /api/admin/users/:id/role
// @access Private — Admin only
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  // Validate the role value
  if (!['user', 'seller', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Invalid role. Must be user, seller, or admin.');
  }

  // Prevent admin from demoting themselves
  if (req.params.id === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot change your own role.');
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  ).select('-password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.json(user);
});

// @desc   Get all orders (across all users)
// @route  GET /api/admin/orders
// @access Private — Admin only
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = { getStats, getAllUsers, updateUserRole, getAllOrders };
