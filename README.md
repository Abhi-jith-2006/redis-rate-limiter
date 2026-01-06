REDIS RATE LIMITER

A simple Express rate-limiting middleware built using Redis sorted sets and Lua scripting to ensure atomic, concurrency-safe request limiting.

FEATURES

- Limits requests per client (IP-based)
- Configurable request limit and time window
- Sliding window rate limiting (accurate, no burst abuse)
- Atomic enforcement using Redis Lua scripts
- Stateless Node.js application
- Fails open if Redis is unavailable

WORKING

- Each request is recorded as a timestamp in a Redis sorted set
- Old timestamps outside the time window are removed
- Remaining timestamps are counted to decide allow/bloc
- All operations run atomically inside Redis using Lua

USAGE OF REDIS + LUA

- Redis is in-memory → low latency
- Sorted sets allow efficient time-based cleanup and counting
- Lua guarantees atomic execution under concurrency
- Prevents race conditions across multiple app instances



BLOCKED REQ RETURN :

HTTP 429 Too Many Requests


HEADERS

X-RateLimit-Limit
X-RateLimit-Remaining

TRADE-OFFS

- Rate limits reset if Redis restarts
- Not designed for billing or persistent tracking
- These trade-offs are intentional.

WHAT THIS PROJECT DEMONSTRATES

- Redis data modeling
- Atomic operations with Lua
- Stateless backend design
- Production-style middleware implementation