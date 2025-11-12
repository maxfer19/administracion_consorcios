const express = require('express');
const router = express.Router();

// Provider routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Provider routes OK' });
});

module.exports = router;
