const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Inicializar carrito en sesión
function initCarrito(req) {
    if (!req.session.carrito) {
        req.session.carrito = [];
    }
}

// Mostrar carrito
router.get('/carrito', (req, res) => {
    initCarrito(req);
    res.render('usuarios/carrito/list', { carrito: req.session.carrito });
});

// Agregar producto al carrito
router.post('/carrito/agregar', async (req, res) => {
    initCarrito(req);

    const { producto_id, cantidad } = req.body;

    const [rows] = await db.query('SELECT * FROM productos WHERE id_producto = ?', [producto_id]);
    if (rows.length === 0) return res.send("Producto no encontrado");

    const producto = rows[0];
    const existente = req.session.carrito.find(p => p.id_producto === producto_id);

    if (existente) {
        existente.cantidad += parseInt(cantidad);
    } else {
        req.session.carrito.push({
            id_producto: producto.id_producto,
            nombre: producto.nombre,
            precio: parseFloat(producto.precio),
            cantidad: parseInt(cantidad)
        });
    }

    res.redirect('/carrito');
});

// Eliminar un producto del carrito
router.get('/carrito/eliminar/:id', (req, res) => {
    initCarrito(req);
    req.session.carrito = req.session.carrito.filter(p => p.id_producto != req.params.id);
    res.redirect('/carrito');
});

router.post('/carrito/checkout', async (req, res) => {
    initCarrito(req);

    if (!req.session.usuario) {
        return res.send("Debes iniciar sesión para finalizar la compra");
    }

    const idUsuario = req.session.usuario.id_usuario;
    const carrito = req.session.carrito;

    if (carrito.length === 0) return res.send("El carrito está vacío");

    const total = carrito.reduce((acc, p) => acc + (p.precio * p.cantidad), 0);

    // Crear pedido
    const [pedido] = await db.query(`
        INSERT INTO pedidos (id_usuario, id_producto, estado)
        VALUES (?, NULL, 'pendiente')
    `, [idUsuario]);

    const pedidoId = pedido.insertId;

    // Insertar cada producto
    for (let item of carrito) {
        await db.query(`
            INSERT INTO pedidos_detalle (id_pedido, id_producto, cantidad, precio)
            VALUES (?, ?, ?, ?)
        `, [
            pedidoId,
            item.id_producto,
            item.cantidad,
            item.precio
        ]);
    }

    req.session.carrito = [];

    res.render('usuarios/carrito/confirmacion', { pedido_id: pedidoId });
});



module.exports = router;
