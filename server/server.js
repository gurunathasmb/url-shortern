const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const Url = require('./models/Url');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(()=>console.log('MongoDB connected'))
  .catch((err)=>{ console.error('MongoDB connection error:', err); process.exit(1); });

// POST /api/shorten
app.post('/api/shorten', async (req, res) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'longUrl is required' });

    // Check if already exists
    let existing = await Url.findOne({ longUrl });
    if (existing) {
      return res.json({ shortCode: existing.shortCode, shortUrl: `${BASE_URL}/${existing.shortCode}` });
    }

    const { customCode } = req.body; // optional
    const url = new Url({ longUrl, customCode });
    await url.save();
    res.json({ shortCode: url.shortCode, shortUrl: `${BASE_URL}/${url.shortCode}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET list (admin)
app.get('/api/list', async (req, res) => {
  const key = req.header('x-admin-key') || req.query.adminKey;
  if (key !== process.env.ADMIN_KEY) return res.status(401).json({ error: 'Unauthorized' });

  const list = await Url.find().sort({ createdAt: -1 });
  res.json(list);
});

// Redirect route
app.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const entry = await Url.findOne({ shortCode });
    if (!entry) return res.status(404).send('Not found');

    entry.visits += 1;
    entry.lastVisitedAt = new Date();
    await entry.save();

    return res.redirect(entry.longUrl);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
