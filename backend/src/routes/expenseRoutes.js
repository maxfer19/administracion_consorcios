const express = require('express');
const router = express.Router();

// Expense routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Expense routes OK' });
});

module.exports = router;
