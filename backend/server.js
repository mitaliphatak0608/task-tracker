const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// --> ADD THIS IMPORT
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connection established successfully'))
  .catch((err) => console.error('❌ MongoDB connection failed:', err.message));

// --> ADD THIS LINE TO USE THE ROUTES
app.use('/api/tasks', taskRoutes);

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('Task Tracker API is running!');
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port: ${PORT}`);
});