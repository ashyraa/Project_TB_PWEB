const db = require('../db'); 
const bcrypt = require('bcryptjs'); 

const showLoginPage = (req, res) => {
    res.render('login');
};

const processLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Cari user di tabel 'users' berdasarkan email
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        
        // Kalau email gak ketemu
        if (users.length === 0) {
            return res.send("Email tidak ditemukan!"); 
        }

        const user = users[0];

        // 2. Pengecekan Password
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.send("Password salah!");
        }

        // 3. Ambil Role user dari database
        const [roles] = await db.execute(`
            SELECT r.name 
            FROM roles r
            JOIN model_has_roles mhr ON r.id = mhr.role_id
            WHERE mhr.model_id = ?
        `, [user.id]);

        // Buat array berisi nama role, misal: ['admin'] atau ['admin_kepegawaian']
        const userRoles = roles.map(role => role.name);

        // 4. Simpan identitas ke dalam Session
        req.session.userId = user.id;
        req.session.userEmail = user.email;
        req.session.userName = user.name;
        req.session.roles = userRoles; 

        // 5. Langsung alihkan ke halaman dashboard utama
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