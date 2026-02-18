import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import path from 'path';
// Import Routes
import adminRoutes from './routes/admin.js';
import publicRoutes from './routes/public.js';
dotenv.config({ path: '.env.local' });
const app = express();
const PORT = process.env.PORT || 5000;
// Security Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve static files for uploaded images
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
import requestOrderRoutes from './routes/requestOrder.js';
// Routes
app.use('/api/admin', adminRoutes);
app.use('/api', publicRoutes); // Public routes for products
app.use('/api/request-order', requestOrderRoutes);
// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message || 'Something went wrong!' });
});
app.get('/', (req, res) => {
    res.send('ProductAdd API');
});
async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is missing');
        }
        console.log('Attempting to connect to MongoDB Atlas...');
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000, // fail fast if unreachable
        });
        console.log('✅ Connected to MongoDB Atlas');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error('❌ MongoDB Atlas connection failed:', error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=index.js.map