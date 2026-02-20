const express = require("express");
const router = express.Router();

const connection = require("../database");

const db = connection;


// VER LIBROS

router.get("/", async (req,res)=>{

const [rows] = await db.query("SELECT * FROM libros");

res.json(rows);

});


// AGREGAR LIBRO

router.post("/", async (req,res)=>{

const {titulo,autor,stock} = req.body;

await db.query(
"INSERT INTO libros (titulo,autor,stock) VALUES (?,?,?)",
[titulo,autor,stock]
);

res.json({message:"Libro agregado"});

});


// ELIMINAR

router.delete("/:id", async (req,res)=>{

const id = req.params.id;

await db.query(
"DELETE FROM libros WHERE id=?",
[id]
);

res.json({message:"Libro eliminado"});

});


module.exports = router;