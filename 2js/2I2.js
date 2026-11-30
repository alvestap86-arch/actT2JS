"use strict"
{
    let numeros = document.getElementsByClassName("numeros")[0];
    for (let i = 1; i <= 100; i++) {
        let numero = document.createElement("div");
        numero.classList.add("numero", "numero" + i);
        numero.textContent = i;
        numeros.appendChild(numero);
    }
    
    
    function contarDivisores(n) {
        let cont = 0;
        for (let i = 1; i <= n; i++) {
            if (n % i === 0) {
                cont++;
            }
        }
        return cont;
    }

    let casillas = document.getElementsByClassName("numero");
    document.getElementById("calcular").addEventListener("click", (evento) => {
        for (let casilla of casillas) {
            let n = Number(casilla.textContent);
            if (contarDivisores(n) === 3) {
                casilla.classList.add("amarillo");
            }
        }
    });
    
    document.getElementById("restablecer").addEventListener("click", (evento) => {
        for (let casilla of casillas) {
            casilla.classList.remove("amarillo");
        }
    });
}
