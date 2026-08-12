const express = require('express');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// Auth & Admin Middleware
function adminMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Yetkisiz erişim.' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Geçersiz jeton.' });
  }
}

// GET ALL USERS FOR ADMIN
router.get('/users', adminMiddleware, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { petitions: true } }
      }
    });
    res.json({ users });
  } catch (error) {
    console.error('Admin Users Fetch Error:', error);
    res.status(500).json({ error: 'Kullanıcılar alınamadı.' });
  }
});

// ADD CREDITS TO USER
router.post('/add-credits', adminMiddleware, async (req, res) => {
  try {
    const { userId, amount } = req.body;
    const user = await prisma.user.update({
      where: { id: userId },
      data: { credits: { increment: parseInt(amount) || 10 } }
    });
    res.json({ success: true, user });
  } catch (error) {
    console.error('Admin Add Credits Error:', error);
    res.status(500).json({ error: 'Kredi eklenemedi.' });
  }
});

// ACTIVATE UNLIMITED SUBSCRIPTION (30 DAYS)
router.post('/activate-subscription', adminMiddleware, async (req, res) => {
  try {
    const { userId, days } = req.body;
    const daysToAdd = parseInt(days) || 30;
    
    const now = new Date();
    const newEndDate = new Date(now.setDate(now.getDate() + daysToAdd));

    const user = await prisma.user.update({
      where: { id: userId },
      data: { subscriptionEndDate: newEndDate }
    });
    res.json({ success: true, user });
  } catch (error) {
    console.error('Admin Subscription Error:', error);
    res.status(500).json({ error: 'Abonelik aktifleştirilemedi.' });
  }
});

module.exports = router;
