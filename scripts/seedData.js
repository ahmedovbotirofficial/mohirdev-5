const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 199.99,
    imageUrl: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Electronics",
    inStock: true,
    stockQuantity: 25
  },
  {
    name: "Premium Coffee Beans - Dark Roast",
    description: "Organic, fair-trade coffee beans with rich, bold flavor. Sourced from the highlands of Colombia.",
    price: 24.99,
    imageUrl: "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Food & Beverages",
    inStock: true,
    stockQuantity: 50
  },
  {
    name: "Ergonomic Office Chair",
    description: "Comfortable office chair with lumbar support, adjustable height, and breathable mesh back. Ideal for long work sessions.",
    price: 299.99,
    imageUrl: "https://images.pexels.com/photos/6585751/pexels-photo-6585751.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Furniture",
    inStock: true,
    stockQuantity: 15
  },
  {
    name: "Smartphone - Latest Model",
    description: "Latest smartphone with advanced camera system, 5G connectivity, and all-day battery life. Available in multiple colors.",
    price: 899.99,
    imageUrl: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Electronics",
    inStock: true,
    stockQuantity: 30
  },
  {
    name: "Yoga Mat - Eco-Friendly",
    description: "Non-slip, eco-friendly yoga mat made from natural rubber. Perfect for yoga, pilates, and general fitness workouts.",
    price: 49.99,
    imageUrl: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Sports & Fitness",
    inStock: true,
    stockQuantity: 40
  },
  {
    name: "Leather Handbag - Designer",
    description: "Elegant leather handbag crafted from premium materials. Features multiple compartments and adjustable strap.",
    price: 179.99,
    imageUrl: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Fashion",
    inStock: true,
    stockQuantity: 20
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof.",
    price: 29.99,
    imageUrl: "https://images.pexels.com/photos/4464482/pexels-photo-4464482.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Sports & Fitness",
    inStock: true,
    stockQuantity: 60
  },
  {
    name: "LED Desk Lamp",
    description: "Adjustable LED desk lamp with multiple brightness levels and color temperatures. USB charging port included.",
    price: 79.99,
    imageUrl: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Home & Garden",
    inStock: true,
    stockQuantity: 35
  },
  {
    name: "Wireless Gaming Mouse",
    description: "High-precision wireless gaming mouse with customizable RGB lighting and programmable buttons. Perfect for gamers.",
    price: 89.99,
    imageUrl: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Electronics",
    inStock: true,
    stockQuantity: 45
  },
  {
    name: "Organic Green Tea",
    description: "Premium organic green tea with antioxidants and natural flavor. Sourced from certified organic farms in Japan.",
    price: 19.99,
    imageUrl: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Food & Beverages",
    inStock: true,
    stockQuantity: 75
  },
  {
    name: "Bluetooth Speaker - Portable",
    description: "Compact wireless speaker with powerful bass and 12-hour battery life. Waterproof design perfect for outdoor adventures.",
    price: 69.99,
    imageUrl: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Electronics",
    inStock: false,
    stockQuantity: 0
  },
  {
    name: "Cotton T-Shirt - Unisex",
    description: "Comfortable cotton t-shirt made from organic materials. Available in various colors and sizes.",
    price: 24.99,
    imageUrl: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Fashion",
    inStock: true,
    stockQuantity: 100
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${products.length} products`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();