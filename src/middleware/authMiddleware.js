module.exports = (req, res, next) => {
    if (!req.session.usuario) {
        return res.redirect('/login');
    }

    // 👇 Hacer disponible el usuario en todas las vistas
    res.locals.usuario = req.session.usuario;

    next();
};


