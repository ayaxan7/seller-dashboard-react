import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

// ES modules compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Firebase configuration using environment variables
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
let db;
try {
  const firebaseApp = initializeApp(firebaseConfig);
  db = getFirestore(firebaseApp);
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
  process.exit(1);
}

// Helper function to fetch collection data
async function fetchCollectionData(collectionName) {
  try {
    const collectionRef = collection(db, collectionName);
    const snapshot = await getDocs(collectionRef);
    const data = [];
    
    snapshot.forEach((doc) => {
      data.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return data;
  } catch (error) {
    console.error(`Error fetching ${collectionName}:`, error);
    throw error;
  }
}

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Seller Dashboard Mock API',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      vendors: '/api/vendors',
      users: '/api/users',
      all: '/api/all'
    },
    timestamp: new Date().toISOString()
  });
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await fetchCollectionData('products');
    res.json({
      success: true,
      count: products.length,
      data: products,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Get all vendors
app.get('/api/vendors', async (req, res) => {
  try {
    const vendors = await fetchCollectionData('vendors');
    res.json({
      success: true,
      count: vendors.length,
      data: vendors,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch vendors',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await fetchCollectionData('users');
    res.json({
      success: true,
      count: users.length,
      data: users,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch users',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Get all data from all collections
app.get('/api/all', async (req, res) => {
  try {
    const [products, vendors, users] = await Promise.all([
      fetchCollectionData('products'),
      fetchCollectionData('vendors'),
      fetchCollectionData('users')
    ]);

    res.json({
      success: true,
      collections: {
        products: {
          count: products.length,
          data: products
        },
        vendors: {
          count: vendors.length,
          data: vendors
        },
        users: {
          count: users.length,
          data: users
        }
      },
      totalRecords: products.length + vendors.length + users.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch all data',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Get a specific product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const products = await fetchCollectionData('products');
    const product = products.find(p => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
        message: `No product found with ID: ${req.params.id}`,
        timestamp: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      data: product,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    firebase: db ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message,
    timestamp: new Date().toISOString()
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    message: `The endpoint ${req.originalUrl} does not exist`,
    availableEndpoints: {
      root: '/',
      products: '/api/products',
      vendors: '/api/vendors',
      users: '/api/users',
      all: '/api/all',
      health: '/health'
    },
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock API server running on http://localhost:${PORT}`);
  console.log(`📊 Available endpoints:`);
  console.log(`   GET http://localhost:${PORT}/`);
  console.log(`   GET http://localhost:${PORT}/api/products`);
  console.log(`   GET http://localhost:${PORT}/api/vendors`);
  console.log(`   GET http://localhost:${PORT}/api/users`);
  console.log(`   GET http://localhost:${PORT}/api/all`);
  console.log(`   GET http://localhost:${PORT}/health`);
});