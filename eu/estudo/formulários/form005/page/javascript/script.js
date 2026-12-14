function acao(event){
    event.preventDefault();
    window.confirm("Atenção: os dados enviados por este formulário não estão protegidos. Deseja continuar mesmo assim?")
    document.getElementById("mensagem").textContent = "Carregando..."
    setTimeout(()=>{
        document.getElementById("mensagem").textContent = "Dados enviados!"
    }, 3000);
    setTimeout(()=>{
        document.location.reload();
    },6000)
    let nome = document.getElementById("nome").value.toUpperCase();
    let email = document.getElementById("email");
    let senha = document.getElementById("senha");
    if (nome === "HELOÍSA" || nome === "HELO"){
        setTimeout(()=>{
            document.getElementById("mensagem").textContent = "Heloísa?"
        }, 4500);
    }
}