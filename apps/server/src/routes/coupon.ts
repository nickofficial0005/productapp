import express from 'express';
import Coupon from '../models/Coupon.js';

const router: express.Router = express.Router();

// GET /api/coupons - List all active coupons
router.get('/', async (req, res) => {
    try {
        const now = new Date();
        const coupons = await Coupon.find({
            active: true,
            $or: [{ startsAt: { $exists: false } }, { startsAt: { $lte: now } }],
            $and: [{ $or: [{ expiresAt: { $exists: false } }, { expiresAt: { $gte: now } }] }]
        }).select('-usageLimit -singleUsePerUser'); // Hide sensitive fields for public list

        res.json(coupons);
    } catch (error: any) {
        res.status(500).json({ message: 'Error fetching coupons', error: error.message });
    }
});

// POST /api/coupons/validate - Validate a coupon
router.post('/validate', async (req, res) => {
    try {
        const { code, cartSubtotal } = req.body;

        if (!code) {
            res.status(400).json({ message: 'Coupon code is required' });
            return;
        }

        const coupon = await Coupon.findOne({ code: code.toUpperCase() });

        if (!coupon) {
            res.status(404).json({ message: 'Coupon not found' });
            return;
        }

        if (!coupon.active) {
            res.status(400).json({ message: 'Coupon is inactive' });
            return;
        }

        const now = new Date();
        if (coupon.startsAt && coupon.startsAt > now) {
            res.status(400).json({ message: 'Coupon is not yet active' });
            return;
        }

        if (coupon.expiresAt && coupon.expiresAt < now) {
            res.status(400).json({ message: 'Coupon has expired' });
            return;
        }

        if (coupon.minOrderAmount && cartSubtotal < coupon.minOrderAmount) {
            res.status(400).json({
                message: `Minimum order of $${coupon.minOrderAmount} required`,
                requiredAmount: coupon.minOrderAmount
            });
            return;
        }

        // Calculate discount
        let discountAmount = 0;
        if (coupon.type === 'percentage') {
            discountAmount = (cartSubtotal * coupon.value) / 100;
            if (coupon.maxDiscount) {
                discountAmount = Math.min(discountAmount, coupon.maxDiscount);
            }
        } else if (coupon.type === 'fixed') {
            discountAmount = Math.min(coupon.value, cartSubtotal);
        } else if (coupon.type === 'free_shipping') {
            // Logic for free shipping can be handled here or frontend can interpret
            discountAmount = 0; // Or standard shipping cost if passed
        }

        res.json({
            valid: true,
            code: coupon.code,
            type: coupon.type,
            value: coupon.value,
            discountAmount: parseFloat(discountAmount.toFixed(2)),
            message: 'Coupon applied successfully'
        });

    } catch (error: any) {
        res.status(500).json({ message: 'Error validating coupon', error: error.message });
    }
});

export default router;
