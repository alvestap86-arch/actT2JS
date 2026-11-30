//Realiza un programa que cuando se pulse un botón con el texto "Nuevo número",
//añada un elemento con un número aleatorio a una lista desordenada (elemento UL).
"use strict"
{
    let boton = document.getElementById("btnNuevo");
    let botonBorrar = document.getElementById("btnBorrar");
    let lista = document.getElementById("lista");

    boton.addEventListener("click", () => {
        //número aleatorio entre 0 y 100
        let numero = Math.floor(Math.random() * 101);

        //crear el elemento li y añadirlo a la lista
        let li = document.createElement("li");
        li.textContent = numero;
        lista.append(li);
    });

    botonBorrar.addEventListener("click", () => {
        //borrar el último elemento de la lista (si hay alguno)
        let ultimo = lista.lastElementChild;
        if (ultimo) {
            ultimo.remove();
        }
    });
}
