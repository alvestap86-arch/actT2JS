"use strict"
{
    const texto1 = document.getElementById("texto1");
    const texto2 = document.getElementById("texto2");
    const formAnag = document.getElementById("formAnag");
    const spanAnag = document.getElementById("spanAnag");

    let validarAnagrama = (texto1, texto2) => {
        let esAnagrama = true;
        let longitud1 = texto1.value.trim().length;
        let longitud2 = texto2.value.trim().length;
        let letras = texto2.value.trim().toLowerCase().split("");
        for (let i = 0; i<longitud2; i++){
            if (!texto1.value.trim().toLowerCase().includes(letras[i])){
                esAnagrama = false;
            }
        }
        if (longitud1 !== longitud2){
            esAnagrama = false;
        }
        return esAnagrama;
    }

    formAnag.addEventListener("submit", function(evento){
        if(!validarAnagrama(texto1, texto2)){
            evento.preventDefault();
            spanAnag.textContent = "el texto 2 no es un anagrama del texto 1";
        }
    });
}