//# Import from services/listings-service/index.js via relative path

const express = require('express');
const cors = require('cors');

// Import directly from root database folder
const { connectDB, Property } = require('../../database');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4002;

// Connect to MongoDB
connectDB('bladwin_commercial');

app.get('/api/listings/commercial', async (req, res) => {
  try {
    const properties = await Property.find({ category: 'Commercial' });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Listings service running on http://localhost:${PORT}`);
});