const createRateLimiter = ({ windowMs, max, message }) => {
  const requests = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip;
    const entry = requests.get(key);

    if (requests.size > 10000) {
      for (const [ip, value] of requests) {
        if (now >= value.resetAt) requests.delete(ip);
      }
    }

    if (!entry || now >= entry.resetAt) {
      requests.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    entry.count += 1;
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
      return res.status(429).json({ success: false, message });
    }

    return next();
  };
};

module.exports = { createRateLimiter };
