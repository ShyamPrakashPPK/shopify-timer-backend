require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const timerRoutes = require('./routes/timerRoutes');

const app = express();

app.use(cors());
app.use(express.json()); 

// Connect Mongoose
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err));

// API routes
app.use('/api/timers', timerRoutes);

// Health check
app.get('/', (req, res) => res.send('Timer API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
