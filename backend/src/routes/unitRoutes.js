const express = require('express');
const router = express.Router();

// Unit routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Unit routes OK' });
});

module.exports = router;
