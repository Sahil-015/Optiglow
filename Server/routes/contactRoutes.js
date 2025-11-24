const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  console.log('📬 New Contact Message:', { name, email, message });

  // You can later save to DB or send email from here

  res.status(200).json({ message: 'Thank you! We will contact you soon.' });
});

module.exports = router;
// @route   GET /api/contact
// @desc    Get all contact messages
router.get('/', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (err) {
    console.error('❌ Error fetching messages:', err);
    res.status(500).json({ message: 'Failed to load messages.' });
  }
});

