import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';

const router = express.Router();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_1234567890', // Default test key if not set
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'secret'
});

// Create Order
router.post('/create-order', async (req, res) => {
    try {
        const { amount, currency = 'USD' } = req.body;

        const options = {
            amount: Math.round(amount * 100), // Razorpay accepts amount in subunits (paise/cents)
            currency,
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error: any) {
        console.error('Razorpay Create Order Error:', error);
        res.status(500).json({ message: 'Error creating payment order', error: error.message });
    }
});

// Verify Payment
router.post('/verify', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const generated_signature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'secret')
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex');

        if (generated_signature === razorpay_signature) {
            res.json({ success: true, message: 'Payment verified successfully' });
        } else {
            res.status(400).json({ success: false, message: 'Invalid signature' });
        }
    } catch (error: any) {
        console.error('Razorpay Verify Error:', error);
        res.status(500).json({ message: 'Error verifying payment', error: error.message });
    }
});

export default router;
