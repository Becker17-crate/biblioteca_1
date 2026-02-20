const express = require("express");
const router = express.Router();

const db = require("../database");

router.post("/", async (req, res) => {

    try {

        const { usuario, libro_id, fecha } = req.body;

        await db.query(
            "INSERT INTO prestamos (usuario, libro_id, fecha) VALUES (?, ?, ?)",
            [usuario, libro_id, fecha]
        );

        await db.query(
            "UPDATE libros SET stock = stock - 1 WHERE id = ?",
            [libro_id]
        );

        res.json({ mensaje: "Prestamo creado" });

    } catch (error) {

        console.log(error);

    }

});



// LISTAR
router.get("/", async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT prestamos.usuario, libros.titulo, prestamos.fecha
            FROM prestamos
            INNER JOIN libros ON libros.id = prestamos.libro_id
        `);

        res.json(rows);

    } catch (error) {

        console.log(error);

    }

});


module.exports = router;
