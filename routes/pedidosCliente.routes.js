const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Middleware para asegurar login
function requireLogin(req, res, next) {
    if (!req.session.usuario) {
        return res.redirect('/login');
    }
    next();
}

// LISTA DE PEDIDOS DEL CLIENTE
router.get('/mis-pedidos', requireLogin, async (req, res) => {
    const id_usuario = req.session.usuario.id_usuario;

    const [pedidos] = await db.query(`
        SELECT 
            p.id_pedido,
            p.fecha_pedido,
            p.estado,
            SUM(d.precio * d.cantidad) AS total
        FROM pedidos p
        LEFT JOIN pedidos_detalle d ON p.id_pedido = d.id_pedido
        WHERE p.id_usuario = ?
        GROUP BY p.id_pedido
        ORDER BY p.fecha_pedido DESC
    `, [id_usuario]);

    res.render('usuarios/pedidos/mis_pedidos', { pedidos });
});

// DETALLE DEL PEDIDO
router.get('/pedido/:id', requireLogin, async (req, res) => {
    const id_pedido = req.params.id;
    const id_usuario = req.session.usuario.id_usuario;

    // Validar que el pedido pertenece al usuario
    const [[pedido]] = await db.query(`
        SELECT * FROM pedidos
        WHERE id_pedido = ? AND id_usuario = ?
    `, [id_pedido, id_usuario]);

    if (!pedido) return res.send("Pedido no encontrado o no autorizado");

    const [productos] = await db.query(`
        SELECT 
            d.cantidad,
            d.precio,
            p.nombre
        FROM pedidos_detalle d
        LEFT JOIN productos p ON d.id_producto = p.id_producto
        WHERE d.id_pedido = ?
    `, [id_pedido]);

    res.render('usuarios/pedidos/detalle', {
        pedido,
        productos
    });
});

module.exports = router;
