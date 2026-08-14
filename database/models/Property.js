const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, default: 'Commercial' },
  propertyType: { type: String, required: true },
  listingType: { type: String, required: true },
  price: { type: Number, required: true },
  areaSqFt: { type: Number, required: true },
  image: { type: String }, // <-- Image URL field
  location: {
    address: { type: String, required: true },
    city: { type: String, required: true }
  }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);