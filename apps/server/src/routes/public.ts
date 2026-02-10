import express from 'express';
import Product from '../models/Product.js';

const router: express.Router = express.Router();

// Get All Products (with Pagination & Search)
router.get('/products', async (req, res) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 12;
        const search = req.query.search as string;

        const query: any = {};
        if (search) {
            query.name = { $regex: search, $options: 'i' }; // Case-insensitive search
        }

        const products = await Product.find(query)
            .sort({ createdAt: -1 }) // Newest first
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Product.countDocuments(query);

        res.json({
            products,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            totalProducts: total
        });

    } catch (error: any) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
});

// Get Single Product by Slug
router.get('/products/:slug', async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.slug });
        if (!product) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }
        res.json(product);
    } catch (error: any) {
        res.status(500).json({ message: 'Error fetching product', error: error.message });
    }
});

export default router;
