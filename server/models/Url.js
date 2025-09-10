const mongoose = require('mongoose');
const { customAlphabet } = require('nanoid');

// 6-character, URL-friendly alphabet
const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 6);

const UrlSchema = new mongoose.Schema({
  longUrl: { type: String, required: true },
  shortCode: { type: String, unique: true, required: true, default: () => nanoid() },
  customCode: { type: String, default: null },
  visits: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  lastVisitedAt: { type: Date, default: null }
});

module.exports = mongoose.model('Url', UrlSchema);
