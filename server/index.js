const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Import Routes
const logRoutes = require('./routes/logRoutes');
app.use('/api', logRoutes);

// Connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/focusfuel')
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });


// Start Server
app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});



