const express = require('express');
const router = express.Router();

// Panggil middleware pelindung yang (seharusnya) udah kita buat di folder middleware
const { requireAuth, requireRole } = require('../middleware/authMiddleware');

// Route Halaman Dashboard Utama (Bisa diakses SIAPA SAJA asal SUDAH LOGIN)
router.get('/dashboard', requireAuth, (req, res) => {
    // Kirim data user dari session ke file EJS (HTML)
    res.render('dashboard', {
        userName: req.session.userName,
        userEmail: req.session.userEmail,
        userRoles: req.session.roles
    });
});

// Route Khusus Admin (PRAKTIK ACL: Hanya bisa diakses kalau rolenya 'Admin')
router.get('/admin-panel', requireAuth, requireRole('Admin'), (req, res) => {
    res.send(`
        <h1>Selamat datang di Panel Rahasia Admin!</h1>
        <p>Halaman ini tidak bisa diakses oleh pegawai biasa atau wadir.</p>
        <a href="/dashboard">Kembali ke Dashboard</a>
    `);
});

module.exports = router;