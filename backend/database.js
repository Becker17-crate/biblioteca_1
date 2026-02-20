const mysql = require("mysql2/promise");

const connection = mysql.createPool({

host:"127.0.0.1",   
user:"root",
password:"123456789",
database:"biblioteca",
port:3306

});

module.exports = connection;


