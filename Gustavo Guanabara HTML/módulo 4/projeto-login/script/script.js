function enviarDados(event) {
    event.preventDefault();
    let p = document.getElementById("mensagem");
    setTimeout(()=>{
        p.innerText = "dados enviados!";
    }, 1000);
    setTimeout(()=>{
        location.reload();
    }, 3000)
}