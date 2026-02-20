const db = require("../database");

exports.obtenerLibros = async(req,res)=>{
const [rows] = await db.query("SELECT * FROM libros");
res.json(rows);
};

exports.crearLibro = async(req,res)=>{
const {titulo,autor,stock} = req.body;
await db.query("INSERT INTO libros(titulo,autor,stock) VALUES(?,?,?)",
[titulo,autor,stock]);
res.json({mensaje:"Libro creado"});
};

exports.actualizarLibro = async(req,res)=>{
const {id} = req.params;
const {titulo,autor,stock} = req.body;
await db.query("UPDATE libros SET titulo=?,autor=?,stock=? WHERE id=?",
[titulo,autor,stock,id]);
res.json({mensaje:"Libro actualizado"});
};

exports.eliminarLibro = async(req,res)=>{
const {id} = req.params;
await db.query("DELETE FROM libros WHERE id=?", [id]);
res.json({mensaje:"Libro eliminado"});
};