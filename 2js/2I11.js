"use strict"
{
    const formEmail = document.getElementById("formEmail");
    const inputEmail = document.getElementById("inputEmail");
    const spanEmail = document.getElementById("spanEmail");

    let listaServidores=["terra.es","google.com","marca.es","yahoo.es"];
    let formato = /^[\w]+@[\w]+\.[\w]+$/;

    let validarEmail = (email) => {
        if (!formato.test(email)){
            return false;
        }
        else{
            let extension = email.split("@")[1];
            if(listaServidores.includes(extension)){
                return true;
            }
            else{
                return false;
            }
        }
    }

    formEmail.addEventListener("submit", function(evento){
        if(!validarEmail(inputEmail.value.trim())){
            evento.preventDefault;
            spanEmail.textContent = "el email no es valido";
        }
    });
}