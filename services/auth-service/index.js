const express = require('express');
const cors = require('cors');
const { connectDB } = require('../../database');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4001;

// Connect Database
connectDB('bladwin_commercial');

app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Auth Microservice running on http://localhost:${PORT}`);
});