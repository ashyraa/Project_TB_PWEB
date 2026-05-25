const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const app = express();

// 1. Middleware untuk membaca data dari form (POST)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Konfigurasi Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret-key-anda',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // Set ke true jika menggunakan HTTPS
        maxAge: 1000 * 60 * 60 * 24 // Berlaku 1 hari
    }
}));

// 3. Konfigurasi View Engine (EJS) dan Folder Public
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// 4. Import Rute Aplikasi
const authRoutes = require('./routes/authRoute');
const dashboardRoutes = require('./routes/dashboardRoute');

// 5. Gunakan Rute Aplikasi
app.use('/', authRoutes);
app.use('/', dashboardRoutes);

// rute default biar gak muncul 'Cannot GET /' lagi kalau akses localhost:3000
app.get('/', (req, res) => {
    res.redirect('/login');
});

// 6. TAKTIK DARURAT: Global Error Handler (Menangkap semua error sistem)
app.use((err, req, res, next) => {
    console.error("Sistem Error:", err.stack);
    
    // Kita paksa sistem ngasih tahu error aslinya apa ke browser kamu
    res.status(500).send(`
        <div style="font-family: sans-serif; padding: 30px; background-color: #fff5f5; color: #c53030; border: 2px dashed #fc8181; rounded: 8px;">
            <h2 style="margin-top: 0;">🚨 Ups, Terjadi Kesalahan Pada Server!</h2>
            <p><strong>Pesan Error Asli:</strong> <code style="background: #fff; padding: 4px 8px; border: 1px solid #feb2b2; border-radius: 4px;">${err.message}</code></p>
            <p style="color: #4a5568; font-size: 14px;">Kemungkinan besar ada nama tabel atau nama kolom database yang tidak cocok dengan query di <code>authController.js</code>.</p>
            <a href="/login" style="display: inline-block; margin-top: 15px; padding: 10px 20px; background: #c53030; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">Coba Login Lagi</a>
        </div>
    `);
});

// 7. Jalankan Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Server berjalan aman di http://localhost:${PORT}`);
    console.log(`=========================================`);
});