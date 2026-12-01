"use strict"
{
    let validarDni = (dni) => {
        let dniT = dni.trim().toUpperCase();
        const regDNI = /^[0-9]{4}[A-Z]$/;

        if (!regDNI.test(dniT)){
            return false;
        }
        let numero = parseInt(dniT.substring(0, 4));
        let letra = dniT.charAt(4);
        let letraCorrecta = letras[numero % 23];
        return letra === letraCorrecta;
    }

    
}