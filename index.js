const { rateLimit } = require('./src/rateLimiter');

(async () => {
  for (let i = 0; i < 5; i++) {
    const res = await rateLimit({
      key: 'rate_limit:test_user',
      limit: 3,
      windowMs: 10000
    });

    console.log(res);
  }
})();

