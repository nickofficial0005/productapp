import express from 'express';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Product from '../models/Product.js';

const router: express.Router = express.Router();

// --- Auth Middleware ---
const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction): void => {
    const authHeader = req.headers['authorization'];
    console.log('DEBUG AUTH: Authorization header:', authHeader);
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (token == null) {
        console.log('DEBUG AUTH: No token provided - sending 401');
        res.sendStatus(401);
        return;
    }

    console.log('DEBUG AUTH: Token received:', token.substring(0, 20) + '...');
    console.log('DEBUG AUTH: JWT_SECRET exists:', !!process.env.JWT_SECRET);

    jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: any) => {
        if (err) {
            console.error('DEBUG AUTH: JWT verification failed:', err.message);
            res.sendStatus(403);
            return;
        }
        console.log('DEBUG AUTH: Token verified successfully');
        // (req as any).user = user;
        next();
    });
};

// --- Multer Setup ---
// Ensure upload directory exists
// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), '../client/public/uploads');
console.log('DEBUG: CWD:', process.cwd());
console.log('DEBUG: UploadDir:', uploadDir);
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueSuffix + path.extname(file.originalname)) // e.g. 1678123123-123456789.jpg
    }
})

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(null, false);
        }
    }
});


// --- Routes ---

// Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const adminUser = process.env.ADMIN_USER;
    const adminPass = process.env.ADMIN_PASS;

    if (!adminUser || !adminPass) {
        res.status(500).json({ message: 'Server misconfiguration: Admin credentials not set' });
        return;
    }

    if (username === adminUser && password === adminPass) {
        const token = jwt.sign({ username: adminUser, role: 'admin' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Generate Slug Helper
const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
}

// Create Product
router.post('/products', authenticateToken, upload.array('images', 5), async (req, res) => {
    try {
        console.log('DEBUG: POST /products Body:', req.body);
        console.log('DEBUG: POST /products Files:', req.files);
        const { name, description, price, tags, isFeatured } = req.body;
        const files = req.files as Express.Multer.File[];

        if (!name) {
            res.status(400).json({ message: 'Product name is required' });
            return;
        }

        let imageUrls: string[] = [];
        if (files) {
            imageUrls = files.map(file => `/uploads/${file.filename}`);
        }

        const slug = generateSlug(name) + '-' + Date.now().toString().slice(-4);

        const newProduct = new Product({
            name,
            slug,
            description,
            price: Number(price) || 0,
            tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim())) : [],
            isFeatured: isFeatured === 'true',
            images: imageUrls
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);

    } catch (error: any) {
        console.error("Error creating product:", error);
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
});

// Update Product
router.put('/products/:id', authenticateToken, upload.array('images', 5), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, tags, isFeatured, existingImages } = req.body;
        const files = req.files as Express.Multer.File[];

        let imageUrls: string[] = [];
        // Keep existing images if sent back
        if (existingImages) {
            imageUrls = Array.isArray(existingImages) ? existingImages : [existingImages];
        }

        // Add new images
        if (files) {
            const newImageUrls = files.map(file => `/uploads/${file.filename}`);
            imageUrls = [...imageUrls, ...newImageUrls];
        }

        const updateData: any = {
            name,
            description,
            price: Number(price) || 0,
            tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim())) : [],
            isFeatured: isFeatured === 'true',
            images: imageUrls
        };

        // If name changed, maybe update slug? Let's skip slug updates for now to avoid broken links, or make it optional.

        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });

        if (!updatedProduct) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }

        res.json(updatedProduct);

    } catch (error: any) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
});


// Delete Product
router.delete('/products/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }

        // Optional: Delete associated image files from disk
        // deletedProduct.images.forEach(imagePath => { ... fs.unlink ... })

        res.json({ message: 'Product deleted successfully' });

    } catch (error: any) {
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
});

export default router;
