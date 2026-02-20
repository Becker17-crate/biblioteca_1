const express = require("express");
const router = express.Router();

const connection = require("../database");


/* ==========================
   OBTENER PRESTAMOS
========================== */

router.get("/", async (req, res) => {

    try {

        const [rows] = await connection.query(`
            SELECT 
            prestamos.id,
            prestamos.usuario_nombre,
            libros.titulo AS libro,
            prestamos.fecha_prestamo
            FROM prestamos
            INNER JOIN libros 
            ON prestamos.libro_id = libros.id
        `);

        res.json(rows);

    } catch (error) {

        console.log(error);
        res.status(500).json(error);

    }

});



/* ==========================
   GUARDAR PRESTAMO
========================== */

router.post("/", async (req, res) => {

    try {

        const { usuario_nombre, libro_id, fecha_prestamo } = req.body;

        console.log(req.body); // 👈 IMPORTANTE PARA VERIFICAR

        await connection.query(`
            INSERT INTO prestamos 
            (usuario_nombre, libro_id, fecha_prestamo)
            VALUES (?, ?, ?)
        `, [usuario_nombre, libro_id, fecha_prestamo]);



        // DESCONTAR STOCK

        await connection.query(`
            UPDATE libros
            SET stock = stock - 1
            WHERE id = ?
        `, [libro_id]);


        res.json({
            mensaje: "Prestamo guardado"
        });

    } catch (error) {

        console.log(error);
        res.status(500).json(error);

    }

});



/* ==========================
   ELIMINAR PRESTAMO
========================== */

router.delete("/:id", async (req, res) => {

    try {

        const id = req.params.id;


        // OBTENER libro_id

        const [rows] = await connection.query(`
            SELECT libro_id
            FROM prestamos
            WHERE id = ?
        `, [id]);


        const libro_id = rows[0].libro_id;


        // ELIMINAR

        await connection.query(`
            DELETE FROM prestamos
            WHERE id = ?
        `, [id]);


        // DEVOLVER STOCK

        await connection.query(`
            UPDATE libros
            SET stock = stock + 1
            WHERE id = ?
        `, [libro_id]);


        res.json({
            mensaje: "Eliminado"
        });

    } catch (error) {

        console.log(error);
        res.status(500).json(error);

    }

});


module.exports = router;