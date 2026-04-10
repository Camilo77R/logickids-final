/**
 * Rate limit simple en memoria.
 * ==================================================
 * Protege endpoints públicos sensibles contra intentos
 * repetidos por fuerza bruta sin agregar dependencias nuevas.
 *
 * IMPORTANTE:
 * Para producción distribuida, esto debería migrar a Redis
 * u otro almacenamiento compartido. Para el MVP local, este
 * middleware ya reduce bastante el riesgo.
 */

const buckets = new Map();

const getClientKey = (req) => {
  const forwardedFor = req.headers['x-forwarded-for'];
  const ip = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor?.split(',')[0]?.trim();

  return ip || req.ip || 'unknown-client';
};

const clearExpiredEntries = (now) => {
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
};

export const createRateLimit = ({
  windowMs,
  maxRequests,
  message,
  keyPrefix,
}) => {
  return (req, res, next) => {
    const now = Date.now();
    clearExpiredEntries(now);

    const bucketKey = `${keyPrefix}:${getClientKey(req)}`;
    const bucket = buckets.get(bucketKey);

    if (!bucket || bucket.resetAt <= now) {
      buckets.set(bucketKey, {
        count: 1,
        resetAt: now + windowMs,
      });
      return next();
    }

    if (bucket.count >= maxRequests) {
      const retryAfterSeconds = Math.ceil((bucket.resetAt - now) / 1000);

      res.setHeader('Retry-After', retryAfterSeconds);
      return res.status(429).json({
        success: false,
        message,
        details: [`Intenta de nuevo en ${retryAfterSeconds} segundos.`],
      });
    }

    bucket.count += 1;
    return next();
  };
};
