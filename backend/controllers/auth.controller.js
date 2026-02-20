const db = require("../database");
exports.login = async (req, res) => {
    const { email, password } = req.body;
    const [rows] = await db.query(
        "SELECT * FROM usuarios WHERE email=? AND password=?",
        [email, password]

    );

    if (rows.length > 0) {
        res.json(rows[0]);
    }
    else {
        res.json(null);
    }

};

const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth.controller");
router.post("/login",auth.login);
module.exports = router;
