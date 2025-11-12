const boton = document.getElementById("botonColor");

const colores = ["lightblue", "lightpink", "lightgreen", "lavender", "beige", "lightyellow"];

function cambiarColor() {
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
}

boton.addEventListener("click", cambiarColor);
