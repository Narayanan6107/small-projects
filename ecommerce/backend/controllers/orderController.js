const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');

// @desc   Create a new order
// @route  POST /api/orders
// @access Private (requires login)
const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items provided');
  }

  const order = new Order({
    user: req.user._id,   // comes from auth middleware
    orderItems,
    totalPrice,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

// @desc   Get all orders for the logged-in user
// @route  GET /api/orders/myorders
// @access Private (requires login)
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = { createOrder, getMyOrders };
