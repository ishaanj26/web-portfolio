require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const createContactEmail = require('./template');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: ['https://ishaan-jain.vercel.app', 'http://localhost:5173'],
    credentials: true
}));
app.use(express.json());

const mailTransport = process.env.SMTP_USER && process.env.SMTP_PASS
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    })
    : null;

// Routes
app.post('/submit', async (req, res) => {
    const { name, email, description } = req.body || {};

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof description !== 'string' ||
        !name.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        !description.trim() ||
        name.length > 120 ||
        email.length > 320 ||
        description.length > 5000
    ) {
        return res.status(400).json({ message: 'Enter a valid name, email, and message (up to 5,000 characters).' });
    }

    if (!mailTransport || !process.env.CONTACT_EMAIL) {
        return res.status(503).json({ message: 'Email delivery is not configured on the server.' });
    }
    console.log("hereeee")
    try {
        const senderName = name.trim();
        const senderEmail = email.trim();
        const message = description.trim();
        const emailContent = createContactEmail({
            name: senderName,
            email: senderEmail,
            message
        });

        await mailTransport.sendMail({
            from: process.env.SMTP_USER,
            to: process.env.CONTACT_EMAIL,
            replyTo: senderEmail,
            ...emailContent
        });

        return res.status(201).json({ message: 'Message sent successfully.' });
    } catch (error) {
        console.error('Contact email delivery failed:', error);
        return res.status(502).json({ message: 'Could not send your message. Please try again later.' });
    }
});

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
