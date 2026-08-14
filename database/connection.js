const mongoose = require('mongoose');

const connectDB = async (dbName = 'bladwin_commercial') => {
  const MONGO_URI = process.env.MONGO_URI || `mongodb://127.0.0.1:27017/${dbName}`;
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB (${dbName})`);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;