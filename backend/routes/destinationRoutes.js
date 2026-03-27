const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all destinations (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { category, city_id } = req.query;
    const where = {};
    if (category) where.category = category;
    if (city_id) where.city_id = BigInt(city_id);

    const destinations = await prisma.destination.findMany({ where });
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Get single destination
router.get('/:id', async (req, res) => {
  try {
    const destination = await prisma.destination.findUnique({
      where: { id: BigInt(req.params.id) }
    });
    if (destination) res.json(destination);
    else res.status(404).json({ error: 'Destination not found' });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;
