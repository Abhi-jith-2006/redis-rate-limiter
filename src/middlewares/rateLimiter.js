const { rateLimit } = require('../rateLimiter');

function rateLimiter({ limit, windowMs }) {
  return async function (req, res, next) {
    try {
      const key = `rate_limit:ip_${req.ip}`;

      const { allowed, remaining } = await rateLimit({
        key,
        limit,
        windowMs
      });

      res.setHeader('X-RateLimit-Limit', limit);
      res.setHeader('X-RateLimit-Remaining', Math.max(0, remaining));

      if (!allowed) {
        return res.status(429).json({
          success: false,
          message: 'Too many requests'
        });
      }

      next();
    } catch (err) {
      console.error('Rate limiter error:', err);
      
      next();
    }
  };
}

module.exports = rateLimiter;
