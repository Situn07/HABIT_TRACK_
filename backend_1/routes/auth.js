const express = require('express');
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { validateRegisterInput, validateLoginInput } = require('../middleware/validation');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', validateRegisterInput, registerUser);
router.post('/login', validateLoginInput, loginUser);
router.get('/profile', protect, getUserProfile);

module.exports = router;