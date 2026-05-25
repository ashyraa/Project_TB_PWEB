const express = require('express');
const router = express.Router();

// Kita buat rute langsung tanpa pengaman dulu biar bisa tampil
router.get('/dashboard', (req, res) => {
    res.render('dashboard', {
        userName: 'Admin HR',
        userEmail: 'admin@hrsystem.id',
        roles: ['admin'] // Kita set langsung role-nya sebagai admin
    });
});

module.exports = router;
