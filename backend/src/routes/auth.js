const express = require('express');
const { authenticate, authorize } = require('../middlewares/auth');
const { register, login, verifyToken } = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/verify', authenticate, verifyToken);

module.exports = router;
