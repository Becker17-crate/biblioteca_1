const express = require("express");
const app = express();

const connection = require("./database");

app.use(express.json());


// SERVIR FRONTEND
app.use(express.static("frontend"));



// IMPORTAR RUTAS
const librosRoutes = require("./routes/libros.routes");
const prestamosRoutes = require("./routes/prestamos.routes");



// USAR RUTAS
app.use("/api/libros", librosRoutes);
app.use("/api/prestamos", prestamosRoutes);



// PROBAR CONEXION MYSQL (SIN await)
connection.getConnection()
.then(conn => {

    console.log("MySQL conectado");
    conn.release();

})
.catch(err => {

    console.error("Error MySQL:", err);

});



// INICIAR SERVIDOR
app.listen(3000, () => {

    console.log("http://localhost:3000");

});