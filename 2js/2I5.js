"use strict"
{
    let pos = document.getElementById("posicion");

    document.addEventListener("mousemove", (evento) => {
        pos.textContent = "X: " + evento.screenX + " Y: " + evento.screenY;
    });
}
