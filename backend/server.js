// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const booksRouter = require('./routes/books');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON bodies

// API routes
app.use('/api/books', booksRouter);

// Optional: serve the frontend if you want to host both from one server.
// If you prefer serving frontend separately, skip the block below.
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));
app.get('/', (req, res) => res.sendFile(path.join(frontendPath, 'index.html')));

// Connect DB & start server
const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bookstore')
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
