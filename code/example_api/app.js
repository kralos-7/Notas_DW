
// Elementos HTML
const boton = document.getElementById("btnCargar");
const contenedor = document.getElementById("usuarios");

// Evento del botón
boton.addEventListener("click", obtenerUsuarios);

// Función para consumir la API
function obtenerUsuarios() {

    contenedor.innerHTML = "Cargando usuarios...";

    fetch("https://jsonplaceholder.typicode.com/users")

        .then(respuesta => {
            return respuesta.json();
        })

        .then(datos => {

            contenedor.innerHTML = "";

            datos.forEach(usuario => {

                contenedor.innerHTML += `
                    <div class="usuario">
                        <h3>${usuario.name}</h3>
                        <p>Correo: ${usuario.email}</p>
                        <p>Ciudad: ${usuario.address.city}</p>
                    </div>
                `;

            });

        })

        .catch(error => {
            contenedor.innerHTML = "Error al consultar la API";
            console.error(error);
        });
}
