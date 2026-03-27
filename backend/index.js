const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// JSON serialization patch for BigInt
BigInt.prototype.toJSON = function () {
  return this.toString();
};

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Digital Tourism City Portal API' });
});

// Import Routes
const cityRoutes = require('./routes/cityRoutes');
const historyRoutes = require('./routes/historyRoutes');
const cultureRoutes = require('./routes/cultureRoutes');
const destinationRoutes = require('./routes/destinationRoutes');

app.use('/api/cities', cityRoutes);
app.use('/api/histories', historyRoutes);
app.use('/api/cultures', cultureRoutes);
app.use('/api/destinations', destinationRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
