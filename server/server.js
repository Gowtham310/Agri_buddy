require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const scanRoutes = require('./routes/scan');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api', scanRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Connect to MongoDB and start server
const startServer = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/agribuddy';
        await mongoose.connect(mongoUri);
        console.log('✅ MongoDB connected:', mongoUri);

        app.listen(PORT, () => {
            console.log(`🚀 Agri Buddy API running on http://localhost:${PORT}`);
            console.log(`📋 Health check: http://localhost:${PORT}/health`);
            if (!process.env.PLANT_API_KEY) {
                console.log('ℹ️  No PLANT_API_KEY set – running in DEMO MODE (mock responses)');
            }
        });
    } catch (err) {
        console.error('❌ Failed to connect to MongoDB:', err.message);
        console.error('Make sure MongoDB is running: mongod --dbpath <your-data-path>');
        process.exit(1);
    }
};

startServer();
