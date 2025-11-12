const express = require('express');
const router = express.Router();

// Document routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Document routes OK' });
});

module.exports = router;
