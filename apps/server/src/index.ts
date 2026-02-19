import './config/env.js'; // Must be the first import
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';

// Import Routes
import adminRoutes from './routes/admin.js';
import publicRoutes from './routes/public.js';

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
import couponRoutes from './routes/coupon.js';
import Coupon from './models/Coupon.js';

import authRoutes from './routes/auth.js';
import ordersRoutes from './routes/orders.js';

app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes); // User auth routes
app.use('/api', publicRoutes); // Public routes for products
app.use('/api/request-order', requestOrderRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/orders', ordersRoutes); // Changed from payment to orders

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message || 'Something went wrong!' });
});

app.get('/', (req: express.Request, res: express.Response) => {
    res.send('ProductAdd API');
});

async function seedCoupons() {
    try {
        const count = await Coupon.countDocuments();
        if (count === 0) {
            console.log('Seeding coupons...');
            await Coupon.insertMany([
                {
                    code: "SPRING20",
                    title: "Spring 20% Off",
                    description: "20% off orders above $75 (max $50 off)",
                    type: "percentage",
                    value: 20,
                    maxDiscount: 50,
                    minOrderAmount: 75,
                    startsAt: new Date(), // Active now
                    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Expires in 30 days
                    active: true
                },
                {
                    code: "WELCOME50",
                    title: "Welcome $50",
                    description: "$50 off first order above $200",
                    type: "fixed",
                    value: 50,
                    minOrderAmount: 200,
                    singleUsePerUser: true,
                    active: true
                },
                {
                    code: "FREESHIP",
                    title: "Free Shipping",
                    description: "Free standard shipping",
                    type: "free_shipping",
                    value: 0,
                    active: true
                }
            ]);
            console.log('Coupons seeded!');
        }
    } catch (error) {
        console.error('Error seeding coupons:', error);
    }
}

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
        await seedCoupons();

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('❌ MongoDB Atlas connection failed:', error);
        process.exit(1);
    }
}

startServer();
