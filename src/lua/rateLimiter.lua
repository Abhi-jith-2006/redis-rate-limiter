-- KEYS[1] = rate limit key
-- ARGV[1] = current timestamp (ms)
-- ARGV[2] = window size (ms)
-- ARGV[3] = request limit

local key = KEYS[1]
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])

-- 1. Remove old requests outside the sliding window
redis.call("ZREMRANGEBYSCORE", key, 0, now - window)

-- 2. Count current requests
local current_count = redis.call("ZCARD", key)

-- 3. If limit reached, block
if current_count >= limit then
  return {0, 0}
end

-- 4. Add current request (UNIQUE MEMBER — IMPORTANT)
redis.call(
  "ZADD",
  key,
  now,
  tostring(now) .. "-" .. tostring(math.random())
)

-- 5. Set expiry so Redis cleans up automatically
redis.call("PEXPIRE", key, window)

-- 6. Allow request, return remaining quota
return {1, limit - current_count - 1}
