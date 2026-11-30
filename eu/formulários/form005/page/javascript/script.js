function acao(event){
    event.preventDefault();
    document.getElementById("mensagem").textContent = "Carregando..."
    setTimeout(()=>{
        document.getElementById("mensagem").textContent = "Dados enviados!"
    }, 3000);
    setTimeout(()=>{
        location.reload()
    }, 4500)
}