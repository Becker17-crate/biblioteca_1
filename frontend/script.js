async function cargarLibros() {

    try {

        const res = await fetch("/api/libros");
        const libros = await res.json();

        let html = "";

        libros.forEach(libro => {

            html += `
            <tr>
                <td>${libro.id}</td>
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>${libro.stock}</td>
                <td>
                    <button onclick="eliminarLibro(${libro.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
            `;

        });

        document.getElementById("tabla").innerHTML = html;

    } catch (error) {

        console.error("Error al cargar libros:", error);

    }

}



async function agregarLibro() {

    try {

        const titulo = document.getElementById("titulo").value;
        const autor = document.getElementById("autor").value;
        const stock = document.getElementById("stock").value;

        await fetch("/api/libros", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                titulo,
                autor,
                stock
            })

        });

        document.getElementById("titulo").value = "";
        document.getElementById("autor").value = "";
        document.getElementById("stock").value = "";

        cargarLibros();

    } catch (error) {

        console.error("Error al agregar libro:", error);

    }

}



async function eliminarLibro(id) {

    try {

        await fetch("/api/libros/" + id, {

            method: "DELETE"

        });

        cargarLibros();

    } catch (error) {

        console.error("Error al eliminar libro:", error);

    }

}



// cargar al iniciar

cargarLibros();
