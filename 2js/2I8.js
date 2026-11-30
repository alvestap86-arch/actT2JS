"use strict"
{
    function colorAleatorio() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return "rgb("+r+", "+g+", "+b+")";
    }
    
    document.addEventListener("dblclick", () => {
        document.body.style.backgroundColor = colorAleatorio();
    });
}