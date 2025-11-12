const express = require('express');
const router = express.Router();

// Building routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Building routes OK' });
});

module.exports = router;
