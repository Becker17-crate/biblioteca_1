const db = require("../database");
exports.obtener = async (req, res) => {
    const [rows] = await db.query(
        "SELECT * FROM usuarios"
    );
    res.json(rows);
};

exports.crear = async (req, res) => {
    const { nombre, email, password, tipo } = req.body;
    await db.query(
        "INSERT INTO usuarios(nombre,email,password,tipo) VALUES(?,?,?,?)",
        [nombre, email, password, tipo]
    );
    res.json("ok");
};
