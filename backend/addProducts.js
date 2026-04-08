import mongoose from 'mongoose';
import Product from './models/product.js';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const addSampleProducts = async () => {
  const products = [
    {
      title: 'Laptop',
      description: 'A powerful laptop for work and gaming',
      price: 50000,
      category: 'Electronics',
      image: 'https://via.placeholder.com/300x200?text=Laptop',
      stock: 10,
    },
    {
      title: 'Smartphone',
      description: 'Latest smartphone with advanced features',
      price: 30000,
      category: 'Electronics',
      image: 'https://via.placeholder.com/300x200?text=Smartphone',
      stock: 20,
    },
    {
      title: 'Book',
      description: 'A great book to read',
      price: 500,
      category: 'Books',
      image: 'https://via.placeholder.com/300x200?text=Book',
      stock: 50,
    },
  ];

  try {
    await Product.insertMany(products);
    console.log('Sample products added');
  } catch (error) {
    console.error('Error adding products:', error);
  }
};

const run = async () => {
  await connectDB();
  await addSampleProducts();
  process.exit();
};

run();