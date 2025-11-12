const express = require('express');
const router = express.Router();

// Amenity routes placeholder
router.get('/health', (req, res) => {
  res.json({ status: 'Amenity routes OK' });
});

module.exports = router;
