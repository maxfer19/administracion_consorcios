const express = require('express');
const router = express.Router();

// Auth routes will be implemented here
// POST /api/auth/register
// POST /api/auth/login
// POST /api/auth/refresh-token
// POST /api/auth/logout
// POST /api/auth/forgot-password
// POST /api/auth/reset-password
// POST /api/auth/verify-email

router.get('/health', (req, res) => {
  res.json({ status: 'Auth routes OK' });
});

module.exports = router;
