const express = require('express');
const router = express.Router();

// Jalur di bawah ini sudah disesuaikan dengan folder 'middleware/authMiddleware.js' di VS Code kamu
const { requireAuth } = require('../middleware/authMiddleware'); 

// Ambil halaman dashboard utama
router.get('/dashboard', requireAuth, (req, res) => {
    res.render('dashboard', {
        userName: req.session.userName,
        userEmail: req.session.userEmail,
        roles: req.session.roles || []
    });
});

module.exports = router;