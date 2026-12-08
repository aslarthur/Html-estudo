function enviarDados(event){
    event.preventDefault();
    document.getElementById("mensagem").textContent = "Dados enviados!";
    setTimeout(()=>{
        location.reload();
    }, 3000)
}