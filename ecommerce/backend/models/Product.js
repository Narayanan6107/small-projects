const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title:       { type: String, required: true },
    price:       { type: Number, required: true },
    description: { type: String, required: true },
    category:    { type: String, required: true },
    image:       { type: String, default: 'https://placehold.co/300x300?text=Product' },
    stock:       { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
