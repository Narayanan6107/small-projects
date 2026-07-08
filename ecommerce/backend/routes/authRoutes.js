const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// POST /api/auth/register  -> create account
// POST /api/auth/login     -> login and get token
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
