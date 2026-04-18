const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Simple in-memory rate limiting
const rateLimitStore = new Map();

const rateLimit = (maxRequests, windowMs) => {
  return (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    const windowStart = now - windowMs;

    if (!rateLimitStore.has(key)) {
      rateLimitStore.set(key, []);
    }

    const requests = rateLimitStore.get(key);
    // Remove old requests
    const validRequests = requests.filter(time => time > windowStart);
    rateLimitStore.set(key, validRequests);

    if (validRequests.length >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests' });
    }

    validRequests.push(now);
    next();
  };
};

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting: 100 per minute, 1000 per day
app.use('/api', rateLimit(100, 60 * 1000)); // 100 per minute
app.use('/api', rateLimit(1000, 24 * 60 * 60 * 1000)); // 1000 per day

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes will be added here
app.use('/api', require('./routes/analyze'));

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`LinkGuard backend server running on port ${PORT}`);
  });
}

module.exports = app;