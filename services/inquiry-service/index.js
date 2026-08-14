const express = require('express');
const cors = require('cors');
const { connectDB, Inquiry } = require('../../database');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4003;

connectDB('bladwin_commercial');

// Submit a property lead/inquiry
app.post('/api/inquiries', async (req, res) => {
  try {
    const { propertyId, propertyTitle, clientName, clientEmail, phone, message } = req.body;

    if (!propertyId || !clientName || !clientEmail || !message) {
      return res.status(400).json({ error: 'Missing required inquiry fields' });
    }

    const newInquiry = new Inquiry({
      propertyId,
      propertyTitle,
      clientName,
      clientEmail,
      phone,
      message
    });

    await newInquiry.save();
    res.status(201).json({ message: 'Inquiry submitted successfully!', inquiry: newInquiry });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Inquiry Microservice running on http://localhost:${PORT}`);
});