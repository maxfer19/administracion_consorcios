const express = require('express');
const router = express.Router();

// Communication routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Communication routes OK' });
});

module.exports = router;
