const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../config/db'); 

// Login - GET
router.get('/login', (req, res) => {
    res.render('usuarios/login');
});

// Login - POST
router.post('/login', async (req, res) => {
    const { correo, contraseña } = req.body;

    try {
        const [rows] = await db.query(
            'SELECT id_usuario, nombre, correo, contraseña, tipo FROM usuarios WHERE correo = ?',
            [correo]
        );

        if (rows.length === 0) {
            return res.send('Usuario no encontrado');
        }

        const usuario = rows[0];
        const match = await bcrypt.compare(contraseña, usuario.contraseña);

        if (!match) {
            return res.send('Contraseña incorrecta');
        }

        // 🔐 Guardar datos esenciales en sesión
        req.session.usuario = {
            id_usuario: usuario.id_usuario,
            nombre: usuario.nombre,
            correo: usuario.correo,
            tipo: usuario.tipo
        };

        // 🔀 Redirección según tipo
        if (usuario.tipo === 'admin') {
            return res.redirect('/admin/dashboard');
        }

        if (usuario.tipo === 'colaborador') {
            return res.redirect('/colaborador/dashboard'); // si lo usas
        }

        // Cliente → inicio normal
        if (usuario.tipo === 'cliente') {
            return res.redirect('/');
        }

        res.redirect('/');

    } catch (error) {
        console.error(error);
        res.send('Error al iniciar sesión');
    }
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

module.exports = router;
