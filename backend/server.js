const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const helmet = require('helmet'); // Import helmet
require('./scheduler'); // Import and start the scheduler

// Route files
const authRoutes = require('./routes/authRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const botRoutes = require('./routes/botRoutes'); // Import bot routes
const dashboardRoutes = require('./routes/dashboardRoutes'); // Import dashboard routes
const roleRoutes = require('./routes/roleRoutes'); // Import role routes

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

const app = express();

// Middleware
app.use(helmet()); // Use helmet for security
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // To parse JSON request bodies

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/bot', botRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/roles', roleRoutes);

// Define a simple route for testing
app.get('/', (req, res) => {
  res.send('ATS 2.0 API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
