const connectDB = require('./connection');
const Property = require('./models/Property');

const sampleProperties = [
  {
    title: "Bladwin Heights Office Tower",
    category: "Commercial",
    propertyType: "Office Space",
    listingType: "Lease",
    price: 12500,
    areaSqFt: 4500,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    location: {
      address: "100 Financial Way, Floor 8",
      city: "New York"
    }
  },
  {
    title: "Metro Retail Hub & Showroom",
    category: "Commercial",
    propertyType: "Retail",
    listingType: "Sale",
    price: 1850000,
    areaSqFt: 3200,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop",
    location: {
      address: "45 Market Street",
      city: "Chicago"
    }
  },
  {
    title: "LogiTech Industrial Warehouse",
    category: "Commercial",
    propertyType: "Industrial/Warehouse",
    listingType: "Lease",
    price: 28000,
    areaSqFt: 25000,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    location: {
      address: "88 Cargo Way",
      city: "Dallas"
    }
  }
];

async function seed() {
  await connectDB('bladwin_commercial');
  await Property.deleteMany({});
  await Property.insertMany(sampleProperties);
  console.log('Root database seeded successfully with commercial listings and property images!');
  process.exit(0);
}

seed();