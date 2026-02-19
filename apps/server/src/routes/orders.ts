import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Product from '../models/Product.js'; // Ensure .js extension for imports in ES modules
import { authenticateUser, type AuthRequest } from '../middleware/auth.js';
import puppeteer from 'puppeteer';

const router = express.Router();

const key_id = process.env.RAZORPAY_KEY_ID;
const key_secret = process.env.RAZORPAY_KEY_SECRET;

console.log('Razorpay Config:', {
    key_id: key_id ? `${key_id.substring(0, 8)}...` : 'undefined',
    key_secret: key_secret ? '***' : 'undefined'
});

const razorpay = new Razorpay({
    key_id: key_id || 'rzp_test_1234567890',
    key_secret: key_secret || 'secret'
});

// Create Order (Protected)
router.post('/create', authenticateUser, async (req: AuthRequest, res) => {
    try {
        const { items, shippingAddress, currency = 'USD' } = req.body;
        const userId = req.user.userId;

        if (!items || items.length === 0) {
            res.status(400).json({ message: 'No items in order' });
            return
        }

        // 1. Validate Items and Calculate Total Server-Side
        let calculatedTotal = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                res.status(404).json({ message: `Product not found: ${item.productId}` });
                return
            }
            const price = product.price || 0; // Assuming product has price
            calculatedTotal += price * item.qty;
            orderItems.push({
                productId: item.productId,
                name: product.name, // Assuming product has name
                price: price,
                qty: item.qty,
                image: item.image
            });
        }

        const subtotal = calculatedTotal;
        // Apply logic for shipping, tax, coupon here if needed. For now, simple sum.
        const total = subtotal; // + shipping + tax - discount

        // 2. Create Razorpay Order
        const options = {
            amount: Math.round(total * 100), // subunits
            currency,
            receipt: `receipt_${Date.now()}_${userId.substring(0, 5)}`,
            payment_capture: 1
        };

        const razorpayOrder = await razorpay.orders.create(options);

        // 3. Save Pending Order to DB
        const newOrder = new Order({
            userId,
            items: orderItems,
            subtotal,
            total,
            currency,
            status: 'pending',
            razorpayOrderId: razorpayOrder.id,
            shippingAddress
        });

        await newOrder.save();

        res.json({
            id: razorpayOrder.id,
            currency: razorpayOrder.currency,
            amount: razorpayOrder.amount,
            orderId: newOrder._id,
            key_id: process.env.RAZORPAY_KEY_ID
        });

    } catch (error: any) {
        console.error('Create Order Error:', error);
        res.status(500).json({ message: 'Error creating order', error: error.message });
    }
});

// Verify Payment (Protected)
router.post('/verify', authenticateUser, async (req: AuthRequest, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const generated_signature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'secret')
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex');

        if (generated_signature !== razorpay_signature) {
            res.status(400).json({ success: false, message: 'Invalid signature' });
            return
        }

        // Update Order
        const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });
        if (!order) {
            res.status(404).json({ success: false, message: 'Order not found' });
            return
        }

        order.status = 'paid';
        order.razorpayPaymentId = razorpay_payment_id;
        order.updatedAt = new Date();
        await order.save();

        // Save Payment
        const payment = new Payment({
            orderId: order._id,
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            amount: order.total,
            currency: order.currency,
            status: 'captured',
            method: 'razorpay', // We could fetch detals from Razorpay API to be more specific
            captured: true
        });
        await payment.save();

        res.json({ success: true, message: 'Payment verified', orderId: order._id });

    } catch (error: any) {
        console.error('Verify Payment Error:', error);
        res.status(500).json({ message: 'Error verifying payment', error: error.message });
    }
});

// Get User Orders (Protected)
router.get('/user', authenticateUser, async (req: AuthRequest, res) => {
    try {
        const orders = await Order.find({ userId: req.user.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error: any) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
});

// Get Single Order (Protected)
router.get('/:id', authenticateUser, async (req: AuthRequest, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            res.status(404).json({ message: 'Order not found' });
            return
        }

        if (order.userId.toString() !== req.user.userId) {
            res.status(403).json({ message: 'Unauthorized' });
            return
        }

        res.json(order);
    } catch (error: any) {
        res.status(500).json({ message: 'Error fetching order', error: error.message });
    }
});

// Get Order Receipt (Protected)
router.get('/:id/receipt', authenticateUser, async (req: AuthRequest, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            res.status(404).json({ message: 'Order not found' });
            return
        }

        if (order.userId.toString() !== req.user.userId) {
            res.status(403).json({ message: 'Unauthorized' });
            return
        }

        // Generate HTML for Receipt
        const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #333; }
                .header { text-align: center; margin-bottom: 40px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
                .logo { font-size: 24px; font-weight: bold; color: #eead2b; letter-spacing: 2px; }
                .meta { display: flex; justify-content: space-between; margin-bottom: 30px; font-size: 14px; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
                th { text-align: left; padding: 10px; border-bottom: 2px solid #eee; font-size: 12px; text-transform: uppercase; color: #888; }
                td { padding: 15px 10px; border-bottom: 1px solid #eee; }
                .total-row td { border-top: 2px solid #333; border-bottom: none; font-weight: bold; font-size: 16px; padding-top: 20px; }
                .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #888; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="logo">CHRONOS</div>
                <p>Luxury Horology</p>
            </div>
            
            <div class="meta">
                <div>
                    <strong>Order #:</strong> ${order._id}<br>
                    <strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}<br>
                    <strong>Status:</strong> ${order.status.toUpperCase()}
                </div>
                <div style="text-align: right">
                     <strong>Billed To:</strong><br>
                     ${order.shippingAddress?.firstName || ''} ${order.shippingAddress?.lastName || ''}<br>
                     ${order.shippingAddress?.street || ''}<br>
                     ${order.shippingAddress?.city || ''}, ${order.shippingAddress?.country || ''}
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(item => `
                    <tr>
                        <td>${item.name}</td>
                        <td>${item.qty}</td>
                        <td>$${item.price.toFixed(2)}</td>
                        <td>$${(item.price * item.qty).toFixed(2)}</td>
                    </tr>
                    `).join('')}
                    <tr class="total-row">
                        <td colspan="3" style="text-align: right">Total Paid</td>
                        <td>$${order.total.toFixed(2)}</td>
                    </tr>
                </tbody>
            </table>

            <div class="footer">
                <p>Payment ID: ${order.razorpayPaymentId || 'N/A'}</p>
                <p>Thank you for your patronage. This is a computer-generated receipt.</p>
                <p>support@chronos.luxury</p>
            </div>
        </body>
        </html>
        `;

        try {
            const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
            const page = await browser.newPage();
            await page.setContent(htmlContent);
            const pdfBuffer = await page.pdf({ format: 'A4' });
            await browser.close();

            res.set({
                'Content-Type': 'application/pdf',
                'Content-Length': pdfBuffer.length,
                'Content-Disposition': `attachment; filename="receipt_${order._id}.pdf"`
            });
            res.send(Buffer.from(pdfBuffer));
        } catch (pdfError) {
            console.error('PDF Generation Error:', pdfError);
            // Fallback or error
            res.status(500).json({ message: 'Error generating PDF receipt' });
        }

    } catch (error: any) {
        console.error('Receipt Error:', error);
        res.status(500).json({ message: 'Error retrieving receipt', error: error.message });
    }
});

export default router;
