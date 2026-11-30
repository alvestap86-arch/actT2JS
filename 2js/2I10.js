"use strict"
{
    let inputDNI = document.getElementById("inputDNI");
    let dniform = document.getElementById("dniform");
    let mensaje = document.getElementById("mensaje");

    let letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    let validarDni = (dni) => {
        let dniT = dni.trim().toUpperCase();
        const regDNI = /^[0-9]{8}[A-Z]$/;

        if (!regDNI.test(dniT)){
            return false;
        }

        let numero = parseInt(dniT.substring(0, 8));
        let letra = dniT.charAt(8);
        let letraCorrecta = letras[numero % 23];
        return letra === letraCorrecta;
    }
    

    inputDNI.addEventListener("blur", function() {
        if(validarDni(inputDNI.value)) {
            mensaje.textContent = "formato correcto"
        } else {
            mensaje.textContent = "formato incorrecto"
        }
    });

    dniform.addEventListener("submit", function(evento){
        if (!validarDni(inputDNI.value)) {
            evento.preventDefault();
            mensaje.textContent = "El dni No es válido, el envio no se ha realizado"
        }
    });


}