const db = require('../db'); 
const bcrypt = require('bcryptjs'); 

const showLoginPage = (req, res) => {
    res.render('login');
};

const processLogin = async (req, res) => {
    // email di sini berisi 'admin@hrsystem.id' yang diketik dari form kamu
    const { email, password } = req.body; 

    try {
        // 1. CARI BERDASARKAN KOLOM 'email' (Biar klop dengan isi database)
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        
        if (users.length === 0) {
            return res.send("User tidak ditemukan di database!"); 
        }

        const user = users[0];

        // 2. Bandingkan password ketikan '12345678' dengan hash bcrypt asli dari DB
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.send("Password salah! Hash bcrypt tidak cocok.");
        }

        // 3. Ambil role langsung dari kolom 'role' (baris 1 isinya 'admin')
        const userRoles = [user.role]; 

        // 4. Simpan identitas user ke Session
        req.session.userId = user.id;
        req.session.userName = user.name;
        req.session.roles = userRoles; 

        // 5. Alihkan langsung ke halaman dashboard kosongan ber-sidebar kiri
        return res.redirect('/dashboard');

    } catch (error) {
        console.error("Database Error:", error);
        res.status(500).send("Terjadi kesalahan pada server");
    }
};

module.exports = {
    showLoginPage,
    processLogin
};