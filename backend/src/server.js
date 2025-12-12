require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const noteRoutes = require('./routes/noteRoutes');

const app = express();

connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/notes', noteRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Sitesh Server is running on port ${PORT}`);
});