"use strict"
{
    var contenedor = document.getElementById("cajas");

    for (var i = 0; i < 100; i++) {
        var check = document.createElement("input");
        check.type = "checkbox";
        check.value = Math.floor(Math.random() * 101) + 100; // entre 100 y 200

        var label = document.createElement("label");
        label.textContent = i;
        check.onclick = function () {
        if (this.checked) {
            console.log("check" + this.value + " marcado");
        } else {
            console.log("check" + this.value + " desmarcado");
        }
        };

        contenedor.appendChild(check);
        contenedor.appendChild(label);
        contenedor.appendChild(document.createTextNode(" "));
    }

        var checks = document.querySelectorAll("#contenedor input");


    document.getElementById("marcar").onclick = function () {
    for (var i = 0; i < checks.length; i++) {
        checks[i].checked = true;
    }
    };

    document.getElementById("desmarcar").onclick = function () {
    for (var i = 0; i < checks.length; i++) {
        checks[i].checked = false;
    }
    };

    document.getElementById("ampliar").onclick = function () {
    for (var i = 0; i < checks.length; i++) {
        if (checks[i].value % 2 == 0) {
        checks[i].style.width = "30px";
        checks[i].style.height = "30px";
        }
    }
    };

    document.getElementById("restaurar").onclick = function () {
    for (var i = 0; i < checks.length; i++) {
        checks[i].style.width = "";
        checks[i].style.height = "";
    }
    };
}