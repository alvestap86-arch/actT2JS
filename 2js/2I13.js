"use strict"
{
    let formSelects = document.getElementById("formSelects");
    let select1 = document.getElementById("select1");
    let select2 = document.getElementById("select2");

    function añadirOpcion(texto) {
        let opcion = document.createElement("option");
        opcion.value = texto;
        opcion.textContent = texto;
        select2.appendChild(opcion);
    }

    function añadirOpcionDefecto(texto) {
        let opcion = document.createElement("option");
        opcion.value = texto;
        opcion.textContent = texto;
        opcion.selected = true;
        select2.appendChild(opcion);
    }

    select1.addEventListener("change", function(evento){
        let val = select1.value;
        select2.innerHTML = '';
        switch(val){
            case "":
                break;
            case "Alicante":
                añadirOpcion("Alicante Capital");
                añadirOpcion("Elche");
                añadirOpcion("Orihuela");
                break;
            case "Castellon":
                añadirOpcion("CastellonCapital");
                añadirOpcion("Oropesa");
                añadirOpcion("Vinaroz");
                break;
            case "Valencia":
                añadirOpcion("Valencia Capital");
                añadirOpcion("Torrent");
                añadirOpcionDefecto("Mislata");
                break;
        }
    });
}
