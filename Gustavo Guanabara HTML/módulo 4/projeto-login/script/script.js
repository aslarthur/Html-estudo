function enviar(event) {
    event.preventDefault();
    let m = document.getElementsByTagName("h1")[0];
    m.innerText = "Dados enviados!"
    setTimeout(()=>{
        location.reload();
    }, 3000)
}