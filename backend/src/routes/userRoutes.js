const express = require('express');
const router = express.Router();

// User routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'User routes OK' });
});

module.exports = router;
