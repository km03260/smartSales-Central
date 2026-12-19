import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { sendContactNotification } from '../services/emailService.js';
import rateLimit from '../middleware/rateLimit.js';

const router = Router();
const prisma = new PrismaClient();

// Longueurs max alignées sur les colonnes de contact_requests (message : texte libre, borné ici)
const MAX_LENGTH = { name: 200, email: 200, company: 200, phone: 50, message: 5000 };
const TYPES = ['info', 'demo', 'project', 'support', 'other'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+().\/\s-]{6,50}$/;

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Trop de demandes envoyées. Merci de réessayer dans quelques minutes.',
});

/**
 * POST /api/contact
 * Formulaire de contact depuis le site vitrine (seule route publique : la gestion est dans admin/contacts.js).
 * Body: { name, email, company?, phone, message, type?, website? }
 */
router.post('/', contactLimiter, async (req, res) => {
  try {
    const body = req.body || {};

    // Pot de miel : champ invisible pour un humain, rempli par les robots. On fait comme si tout allait bien.
    if (body.website) {
      return res.status(201).json({ success: true });
    }

    const text = (key) => (typeof body[key] === 'string' ? body[key].trim() : '');
    const line = (key) => text(key).replace(/\s+/g, ' ');
    const name = line('name');
    const email = line('email');
    const company = line('company');
    const phone = line('phone');
    const message = text('message');
    const type = TYPES.includes(body.type) ? body.type : 'info';

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: 'Merci de renseigner votre nom, email, téléphone et message.' });
    }
    const values = { name, email, company, phone, message };
    if (Object.keys(MAX_LENGTH).some(key => values[key].length > MAX_LENGTH[key])) {
      return res.status(400).json({ error: 'Un des champs dépasse la longueur autorisée.' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Adresse email invalide.' });
    }
    if (!PHONE_RE.test(phone)) {
      return res.status(400).json({ error: 'Numéro de téléphone invalide.' });
    }

    const contact = await prisma.contactRequest.create({
      data: { name, email, company, phone, message, type },
    });

    // Notification email (non bloquant — on ne veut pas faire échouer la demande si SMTP down)
    sendContactNotification({ name, email, company, phone, message, type })
      .catch(err => console.error('[CONTACT:NOTIFY]', err.message));

    res.status(201).json({ success: true, id: contact.id });
  } catch (error) {
    console.error('[CONTACT]', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

export default router;
