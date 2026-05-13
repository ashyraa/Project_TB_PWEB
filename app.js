// 1. Panggil library
require('dotenv').config();
const express = require('express');
const session = require('express-session');

// 2. Inisialisasi Express (HARUS DI ATAS)
const app = express(); 

// 3. Konfigurasi Session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } 
}));

// 4. Setup View Engine & Middleware dasar
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// ======================================================
// 5. DI SINILAH ROUTER DIPANGGIL
// ======================================================
const authRoute = require('./routes/authRoute');
app.use('/', authRoute);

const dashboardRoute = require('./routes/dashboardRoute');
app.use('/', dashboardRoute);
// ======================================================

// 6. Jalankan Server (HARUS DI PALING BAWAH)
app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});