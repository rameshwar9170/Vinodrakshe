const { RateLimiterMemory } = require('express-rate-limit')
const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
  skip: (req) => req.body?.honeypot?.length > 0, // skip honeypot hits (they already fail validation)
})

module.exports = limiter
