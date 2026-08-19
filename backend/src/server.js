const express = require('express');
const cors = require('cors');
require('dotenv').config();

const driver = require('./config/database');
const recommendationRoutes = require('./routes/recommendationRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/recommendations', recommendationRoutes);

app.get('/api/health', async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      'RETURN "CognoDB connection successful" AS message'
    );

    res.json({
      success: true,
      message: result.records[0].get('message')
    });

  } catch (error) {
    console.error('Database connection failed:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to connect to CognoDB'
    });

  } finally {
    await session.close();
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});