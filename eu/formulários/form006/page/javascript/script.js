function acao(event){
    event.preventDefault();
    document.getElementById("mensagem").textContent = "Carregando..."
    setTimeout(()=>{
        document.getElementById("mensagem").textContent = "Dados enviados!"
    }, 3000);
    setTimeout(()=>{
        document.location.href = "../html/exemplo.html"
    }, 7000);
    let nome = document.getElementById("nome").value.toUpperCase();
    let email = document.getElementById("email");
    let senha = document.getElementById("senha");
    if (nome === "HELOÍSA" || nome === "HELO"){
        setTimeout(()=>{
            document.getElementById("mensagem").textContent = "Heloísa?"
        }, 4500);
    }
}