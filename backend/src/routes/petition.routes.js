const express = require('express');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { generatePetitionAI } = require('../services/ai.service');
const { generateDocxBuffer } = require('../services/docx.service');

const router = express.Router();
const prisma = new PrismaClient();

// Auth Middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Yetkilendirme jetonu gerekli.' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Geçersiz jeton.' });
  }
}

// GENERATE NEW PETITION
router.post('/generate', authMiddleware, async (req, res) => {
  try {
    const { caseType, inputs } = req.body;

    const user = await prisma.user.findUnique({ where: { id: req.user.userId } });
    if (!user) return res.status(404).json({ error: 'Kullanıcı bulunamadı.' });

    // Check Credit or Active Subscription
    const hasActiveSub = user.subscriptionEndDate && user.subscriptionEndDate > new Date();
    if (!hasActiveSub && user.credits <= 0) {
      return res.status(402).json({ error: 'Yeterli dilekçe krediniz bulunmamaktadır. Lütfen paket satın alın.' });
    }

    // Deduct 1 credit if not subscribed
    if (!hasActiveSub) {
      await prisma.user.update({
        where: { id: user.id },
        data: { credits: { decrement: 1 } }
      });
    }

    // Call Gemini AI
    let generatedContent;
    try {
      generatedContent = await generatePetitionAI(caseType, inputs);
    } catch (aiErr) {
      // Refund credit if AI call crashes
      if (!hasActiveSub) {
        await prisma.user.update({
          where: { id: user.id },
          data: { credits: { increment: 1 } }
        });
      }
      throw aiErr;
    }

    // Save Petition to Database Archive
    const title = `${caseType} Dilekçesi - ${inputs.davaci || 'Dava'}`;
    const petition = await prisma.petition.create({
      data: {
        userId: user.id,
        title,
        caseType,
        inputs: JSON.stringify(inputs),
        generatedContent
      }
    });

    const updatedUser = await prisma.user.findUnique({ where: { id: user.id } });

    res.status(201).json({
      success: true,
      petition,
      remainingCredits: updatedUser.credits
    });
  } catch (error) {
    console.error('Petition Generate Error:', error);
    res.status(500).json({ error: 'Dilekçe oluşturulurken bir hata oluştu.' });
  }
});

// GET USER PETITIONS (Archive)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const petitions = await prisma.petition.findMany({
      where: { userId: req.user.userId },
      orderBy: { createdAt: 'desc' }
    });
    res.json({ petitions });
  } catch (error) {
    console.error('Petitions Fetch Error:', error);
    res.status(500).json({ error: 'Dilekçeler alınamadı.' });
  }
});

// UPDATE PETITION CONTENT (Live Editor Auto-save)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { generatedContent, title } = req.body;

    const petition = await prisma.petition.update({
      where: { id },
      data: {
        generatedContent,
        ...(title ? { title } : {})
      }
    });

    res.json({ success: true, petition });
  } catch (error) {
    console.error('Petition Update Error:', error);
    res.status(500).json({ error: 'Dilekçe güncellenemedi.' });
  }
});

// EXPORT PETITION AS WORD (.DOCX)
router.get('/:id/export/docx', async (req, res) => {
  try {
    const { id } = req.params;
    const petition = await prisma.petition.findUnique({ where: { id } });

    if (!petition) return res.status(404).send('Dilekçe bulunamadı.');

    const docxBuffer = await generateDocxBuffer(petition.generatedContent);

    const filename = `${petition.title.replace(/[^a-zA-Z0-9çğışöüÇĞİŞÖÜ]/g, '_')}.docx`;
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(filename)}"`);
    res.send(docxBuffer);
  } catch (error) {
    console.error('Docx Export Error:', error);
    res.status(500).send('Word belgesi oluşturulurken hata oluştu.');
  }
});

module.exports = router;
