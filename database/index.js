const connectDB = require('./connection');
const Property = require('./models/Property');
const User = require('./models/User');
const Inquiry = require('./models/Inquiry');

module.exports = {
  connectDB,
  Property,
  User,
  Inquiry
};