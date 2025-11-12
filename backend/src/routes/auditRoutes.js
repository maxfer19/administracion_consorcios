const express = require('express');
const router = express.Router();

// Audit routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Audit routes OK' });
});

module.exports = router;
