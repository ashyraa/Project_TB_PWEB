// Middleware untuk cek apakah user SUDAH login
const requireAuth = (req, res, next) => {
    if (req.session.userId) {
        next(); // Kalau ada session, silakan lewat
    } else {
        res.redirect('/login'); // Kalau belum login, tendang balik ke login
    }
};

// Middleware ACL untuk cek apakah user punya ROLE tertentu
const requireRole = (roleRequired) => {
    return (req, res, next) => {
        // Cek apakah user punya role yang dibutuhkan
        if (req.session.roles && req.session.roles.includes(roleRequired)) {
            next(); // Boleh lewat
        } else {
            res.status(403).send("Akses Ditolak: Kamu tidak punya izin melihat halaman ini!");
        }
    };
};

module.exports = { requireAuth, requireRole };