const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

// Route untuk nampilin halaman UI login
router.get('/login', authController.showLoginPage);

// Route untuk memproses data dari form login
router.post('/login', authController.processLogin);

module.exports = router;