const express = require('express');
const router = express.Router();

// Work Order routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Work Order routes OK' });
});

module.exports = router;
