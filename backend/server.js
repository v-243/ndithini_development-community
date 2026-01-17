const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

// Import database pool
const db = require('./config/database');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.json());

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin-auth', require('./routes/adminAuthRoutes'));
app.use('/api/marketplace', require('./routes/marketplaceRoutes'));
app.use('/api/updates', require('./routes/updateRoutes'));
app.use('/api/loans', require('./routes/loanRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    message: 'Server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'An error occurred'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

// Test database connection before starting the server
async function testDatabaseConnection() {
  try {
    console.log('🔌 Testing database connection...');
    console.log(`   Host: ${process.env.DB_HOST}`);
    console.log(`   Database: ${process.env.DB_NAME}`);
    console.log(`   User: ${process.env.DB_USER}`);
    
    const connection = await db.getConnection();
    console.log('✅ Database connection successful!');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error('Error details:', error.message);
    return false;
  }
}

// Start the server
async function startServer() {
  const dbConnected = await testDatabaseConnection();
  
  if (!dbConnected) {
    console.error('⚠️  WARNING: Could not connect to database. Server will start but database operations may fail.');
    console.error('Please check your database configuration in .env file');
  }
  
  app.listen(PORT, () => {
    console.log('\n🚀 Server Configuration:');
    console.log(`   Port: ${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV}`);
    console.log(`   Backend URL: http://localhost:${PORT}`);
    console.log(`   API Base: http://localhost:${PORT}/api`);
    if (dbConnected) {
      console.log(`   Database: ✅ Connected`);
    } else {
      console.log(`   Database: ❌ Not Connected`);
    }
    console.log('\n📝 Available Routes:');
    console.log('   /api/auth - Authentication endpoints');
    console.log('   /api/marketplace - Marketplace endpoints');
    console.log('   /api/updates - Community updates');
    console.log('   /api/loans - Loan management');
    console.log('   /api/admin - Admin operations');
    console.log('   /api/health - Health check');
  });
}

startServer();
