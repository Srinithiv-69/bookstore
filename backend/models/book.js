// models/Book.js
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  publishedDate: { type: Date },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
