const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all cities
router.get('/', async (req, res) => {
  try {
    const cities = await prisma.city.findMany();
    res.json(cities);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Get a single city with its details
router.get('/:id', async (req, res) => {
  try {
    const city = await prisma.city.findUnique({
      where: { id: BigInt(req.params.id) },
      include: {
        histories: true,
        cultures: true,
        foods: true,
        destinations: true,
        modernDevelopments: true,
        travelGuides: true,
      }
    });
    if (city) res.json(city);
    else res.status(404).json({ error: 'City not found' });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;
