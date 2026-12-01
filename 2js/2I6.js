"use strict"
{
    let start = document.getElementById("start");
    let stop = document.getElementById("stop");
    let intervalo = null;

    start.addEventListener("click", function(e){
        if (intervalo === null) {          // evita crear varios intervalos si pulsas varias veces
            intervalo = setInterval(function(){
                alert("hola");
            }, 5000);
        }
    });

    stop.addEventListener("click", function(e){
        clearInterval(intervalo);
        intervalo = null;
    });
}