const mongoose = require('mongoose');

// Task 1: Book Schema [cite: 1]
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  available: { type: Boolean, default: true }
});

// Task 2: Inventory Schema [cite: 2]
const inventorySchema = new mongoose.Schema({
  productName: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true }
});

module.exports = {
  Book: mongoose.model('Book', bookSchema),
  Inventory: mongoose.model('Inventory', inventorySchema)
};
