import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

/**
 * GET /api/admin/contacts/unread-count
 * Nombre de demandes non traitées (status = 'new'). À déclarer AVANT la route '/'.
 */
router.get('/unread-count', async (req, res) => {
  try {
    const count = await prisma.contactRequest.count({ where: { status: 'new' } });
    res.json({ count });
  } catch (error) {
    console.error('[CONTACTS:UNREAD]', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/**
 * GET /api/admin/contacts
 */
router.get('/', async (req, res) => {
  try {
    const contacts = await prisma.contactRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(contacts);
  } catch (error) {
    console.error('[CONTACTS:LIST]', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/**
 * PUT /api/admin/contacts/:id
 * Mettre à jour le statut d'une demande.
 */
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const contact = await prisma.contactRequest.update({
      where: { id: req.params.id },
      data: { status },
    });
    res.json(contact);
  } catch (error) {
    console.error('[CONTACTS:UPDATE]', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

/**
 * DELETE /api/admin/contacts/:id
 */
router.delete('/:id', async (req, res) => {
  try {
    await prisma.contactRequest.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    console.error('[CONTACTS:DELETE]', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

export default router;
