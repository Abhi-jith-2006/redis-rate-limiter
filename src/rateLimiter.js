const fs = require('fs');
const path = require('path');
const { redis } = require('./redis');

const luaScript = fs.readFileSync(
  path.join(process.cwd(), 'src/lua/rateLimiter.lua'),
  'utf8'
);

async function rateLimit({ key, limit, windowMs }) {
  const now = Date.now();

  const [allowed, remaining] = await redis.eval(
    luaScript,
    1,
    key,
    now,
    windowMs,
    limit
  );

  return {
    allowed: allowed === 1,
    remaining
  };
}

module.exports = { rateLimit };

