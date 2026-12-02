
const celdas = document.querySelectorAll(".celda");
const mensaje = document.getElementById("mensaje");
const reiniciar = document.getElementById("reiniciar");

let turno = "X";
let tablero = ["", "", "", "", "", "", "", "", ""];
let terminado = false;

const combinaciones = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

celdas.forEach(celda => {
    celda.addEventListener("click", () => {

        const indice = celda.dataset.index;

        if (tablero[indice] !== "" || terminado) {
            return;
        }

        tablero[indice] = turno;
        celda.textContent = turno;

        if (verificarGanador()) {
            mensaje.textContent = `¡Ganó el jugador ${turno}! 🏆`;
            terminado = true;
            return;
        }

        if (!tablero.includes("")) {
            mensaje.textContent = "¡Empate! 😺";
            terminado = true;
            return;
        }

        turno = turno === "X" ? "O" : "X";

        mensaje.textContent = `Turno del jugador ${turno}`;

        actualizarMarcador();
    });
});

function verificarGanador() {

    for (const combinacion of combinaciones) {

        const [a, b, c] = combinacion;

        if (
            tablero[a] !== "" &&
            tablero[a] === tablero[b] &&
            tablero[a] === tablero[c]
        ) {
            combinacion.forEach(i => {
                celdas[i].classList.add("ganadora");
            });

            return true;
        }
    }

    return false;
}

function actualizarMarcador() {

    document.getElementById("jugadorX")
        .classList.toggle("activo", turno === "X");

    document.getElementById("jugadorO")
        .classList.toggle("activo", turno === "O");
}

reiniciar.addEventListener("click", () => {

    tablero = ["", "", "", "", "", "", "", "", ""];
    turno = "X";
    terminado = false;

    celdas.forEach(celda => {
        celda.textContent = "";
        celda.classList.remove("ganadora");
    });

    mensaje.textContent = "Turno del jugador X";

    actualizarMarcador();
});
