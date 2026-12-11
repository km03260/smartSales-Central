/**
 * Limiteur de débit en mémoire, par IP (une seule instance d'API : pas besoin de store partagé).
 * Suppose app.set('trust proxy', 1) pour que req.ip soit l'IP du visiteur et non celle du proxy.
 */
export default function rateLimit({ windowMs, max, message }) {
  const hits = new Map(); // ip -> horodatages des requêtes encore dans la fenêtre

  // Purge périodique pour que la Map ne grossisse pas indéfiniment
  setInterval(() => {
    const since = Date.now() - windowMs;
    for (const [ip, times] of hits) {
      const recent = times.filter(t => t > since);
      if (recent.length) hits.set(ip, recent);
      else hits.delete(ip);
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const now = Date.now();
    const recent = (hits.get(req.ip) || []).filter(t => t > now - windowMs);
    if (recent.length >= max) {
      res.set('Retry-After', String(Math.ceil((recent[0] + windowMs - now) / 1000)));
      return res.status(429).json({ error: message });
    }
    recent.push(now);
    hits.set(req.ip, recent);
    next();
  };
}
