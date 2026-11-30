"use strict"
{
    let parrafos = document.getElementsByClassName("parrafo");

    for (let parrafo of parrafos) {
        parrafo.addEventListener("mouseleave", (evento) => {
            evento.target.classList.add("oculto");
        });

        parrafo.addEventListener("dblclick", (evento) => {
            evento.target.remove();
        });
    }

    document.getElementById("reaparecer").addEventListener("click", (evento) => {
        for (let parrafo of parrafos) {
            parrafo.classList.remove("oculto");
        }
    });
}
