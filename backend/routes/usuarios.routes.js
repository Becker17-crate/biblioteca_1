const express = require("express");
const router = express.Router();

const connection = require("../database");

const db = connection.promise();


router.post("/login", async (req,res)=>{

const {email,password} = req.body;

const [rows] = await db.query(
"SELECT * FROM usuarios WHERE email=? AND password=?",
[email,password]
);

res.json(rows);

});

module.exports = router;