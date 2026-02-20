const db = require("../database");
exports.obtener = async (req, res) => {
    const [rows] = await db.query(
        "SELECT * FROM reservas"
    );
    res.json(rows);
};

exports.crear = async (req, res) => {
    const { usuario_id, libro_id, fecha, estado } = req.body;
    await db.query(
        "INSERT INTO reservas(usuario_id,libro_id,fecha,estado) VALUES(?,?,?,?)",
        [usuario_id, libro_id, fecha, estado]
    );
    res.json("ok");
};
