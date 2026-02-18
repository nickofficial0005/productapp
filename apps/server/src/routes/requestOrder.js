import express from 'express';
import nodemailer from 'nodemailer';
const router = express.Router();
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, productId, productName, qty, message } = req.body;
        // server-side validation (minimal)
        if (!name || !email || !productId) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });
        const mailOptions = {
            from: `"ProductAdd Request" <${process.env.GMAIL_USER}>`,
            to: process.env.CONTACT_EMAIL, // Send to yourself
            subject: `Order Request: ${productName} (qty: ${qty ?? 1})`,
            html: `
          <h3>New Order Request</h3>
          <p><strong>Product:</strong> ${productName} (${productId})</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone ?? '—'}</p>
          <p><strong>Quantity:</strong> ${qty ?? 1}</p>
          <p><strong>Message:</strong><br/>${message ?? '—'}</p>
          <hr/>
          <p>Sent from ProductAdd app</p>
        `,
        };
        await transporter.sendMail(mailOptions);
        return res.json({ ok: true });
    }
    catch (err) {
        console.error('Send email error', err);
        return res.status(500).json({ error: 'Failed to send email' });
    }
});
export default router;
//# sourceMappingURL=requestOrder.js.map