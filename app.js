const API_URL = "http://localhost:3000/api/productos";

async function cargarDatos() {
    try {
        // 1. Petición GET a tu API local
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        // Convertir respuesta a JSON
        const productos = await respuesta.json();

        // 2. Construir e inyectar la tabla en el DOM
        renderizarTabla(productos);

        // 3. Extraer arreglos separados y dibujar la gráfica
        renderizarGrafica(productos);
    } catch (error) {
        console.error("Error al consumir la API:", error);
        document.getElementById("tabla-datos").innerHTML =
            "<p style='color: red;'>No se pudo conectar con la API. Verifica que el servidor Node.js y MySQL estén encendidos.</p>";
    }
}

function renderizarTabla(productos) {
    const contenedor = document.getElementById("tabla-datos");

    if (productos.length === 0) {
        contenedor.innerHTML = "<p>No hay productos registrados en la base de datos.</p>";
        return;
    }

    let htmlTabla = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre del Producto</th>
                    <th>Precio ($)</th>
                </tr>
            </thead>
            <tbody>
    `;

    productos.forEach((producto) => {
        htmlTabla += `
            <tr>
                <td>${producto.id}</td>
                <td>${producto.nombre}</td>
                <td>$${Number(producto.precio).toFixed(2)}</td>
            </tr>
        `;
    });

    htmlTabla += `
            </tbody>
        </table>
    `;

    contenedor.innerHTML = htmlTabla;
}

function renderizarGrafica(productos) {
    // Extraer etiquetas (nombres) y valores (precios) en arreglos separados
    const nombres = productos.map((producto) => producto.nombre);
    const precios = productos.map((producto) => Number(producto.precio));

    const ctx = document.getElementById("miGrafica").getContext("2d");

    new Chart(ctx, {
        type: "bar", // Puedes cambiarlo a "pie" si prefieres gráfico circular
        data: {
            labels: nombres,
            datasets: [
                {
                    label: "Precio del Producto ($)",
                    data: precios,
                    backgroundColor: [
                        "rgba(37, 99, 235, 0.7)",
                        "rgba(16, 185, 129, 0.7)",
                        "rgba(245, 158, 11, 0.7)",
                        "rgba(239, 68, 68, 0.7)",
                        "rgba(139, 92, 246, 0.7)"
                    ],
                    borderColor: [
                        "rgba(37, 99, 235, 1)",
                        "rgba(16, 185, 129, 1)",
                        "rgba(245, 158, 11, 1)",
                        "rgba(239, 68, 68, 1)",
                        "rgba(139, 92, 246, 1)"
                    ],
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", cargarDatos);