import mongoose from 'mongoose';
import Product from '../models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const products = [
  {
    id: 'p1',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    price: 28999,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Industry-leading noise canceling with two processors and eight microphones for exceptional sound quality.',
    rating: 4.8,
    reviewCount: 1240,
    featured: true,
    stock: 50
  },
  {
    id: 'p2',
    name: 'Apple MacBook Pro 14"',
    price: 164999,
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Supercharged by M2 Pro or M2 Max, MacBook Pro takes its power and efficiency further than ever.',
    rating: 4.9,
    reviewCount: 856,
    featured: true,
    stock: 30
  },
  {
    id: 'p3',
    name: 'Logitech MX Master 3S',
    price: 8299,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Advanced Wireless Mouse with MagSpeed scrolling and ergonomic design.',
    rating: 4.7,
    reviewCount: 3220,
    featured: true,
    stock: 100
  },
  {
    id: 'p4',
    name: 'Samsung Odyssey G9 Gaming Monitor',
    price: 115999,
    category: 'Monitors',
    image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '49 inch curved gaming monitor with 240Hz refresh rate and 1ms response time.',
    rating: 4.6,
    reviewCount: 412,
    featured: false,
    stock: 20
  },
  {
    id: 'p5',
    name: 'Keychron Q1 Pro Mechanical Keyboard',
    price: 16499,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'A fully customizable 75% layout wireless mechanical keyboard with QMK/VIA support.',
    rating: 4.8,
    reviewCount: 156,
    featured: true,
    stock: 60
  },
  {
    id: 'p6',
    name: 'Apple iPad Air (5th Gen)',
    price: 49999,
    category: 'Tablets',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Supercharged by the Apple M1 chip. 12MP Ultra Wide front camera with Center Stage.',
    rating: 4.9,
    reviewCount: 2190,
    featured: false,
    stock: 40
  },
  {
    id: 'p7',
    name: 'Sonos Roam Smart Speaker',
    price: 14999,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'The portable smart speaker for all your listening adventures.',
    rating: 4.5,
    reviewCount: 890,
    featured: false,
    stock: 75
  },
  {
    id: 'p8',
    name: 'Dyson V15 Detect Vacuum',
    price: 61999,
    category: 'Home Appliances',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'The most powerful, intelligent cordless vacuum. Laser reveals microscopic dust.',
    rating: 4.7,
    reviewCount: 1045,
    featured: false,
    stock: 25
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('MongoDB connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log('Products seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error.message);
    process.exit(1);
  }
};

seedProducts();
