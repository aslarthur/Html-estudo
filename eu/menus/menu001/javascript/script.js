let itens = document.getElementById("itens");
let burguer = document.getElementById("burguer");

function mudouTamanho(){
    if (window.innerWidth >= 768) {
        burguer.style.display = "none";
        itens.style.display = "block"
    }
    else {
        burguer.style.display = "block";
        itens.style.display = "none";
    }
}

function mostrarMenu() { 
    if (itens.style.display == "block") {
        itens.style.display = "none";
    }
    else {
        itens.style.display = "block";
    }
}