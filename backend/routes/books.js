// routes/books.js
const express = require('express');
const router = express.Router();
const Book = require('../models/book');

// GET /api/books - list all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/books/:id - get one
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/books - create
router.post('/', async (req, res) => {
  try {
    const { title, author, price, publishedDate, description } = req.body;
    const book = new Book({ title, author, price, publishedDate, description });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: 'Bad request', error: err.message });
  }
});

// PUT /api/books/:id - update
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    const book = await Book.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: 'Bad request', error: err.message });
  }
});

// DELETE /api/books/:id - delete
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
