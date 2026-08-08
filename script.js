const areaCoracoes = document.getElementById("coracoes");

function criarCoracao() {

    const coracao = document.createElement("div");

    coracao.classList.add("coracao");

    coracao.innerHTML = Math.random() > 0.5 ? "❤️" : "🤍";

    // Posição aleatória
    coracao.style.left = Math.random() * 100 + "vw";

    // Tamanho aleatório
    const tamanho = Math.random() * 20 + 15;

    coracao.style.fontSize = tamanho + "px";

    // Velocidade aleatória
    const velocidade = Math.random() * 4 + 5;

    coracao.style.animationDuration = velocidade + "s";

    areaCoracoes.appendChild(coracao);

    // Remove depois da animação
    setTimeout(() => {
        coracao.remove();
    }, velocidade * 1000);
}

// Cria um coração a cada 700ms
setInterval(criarCoracao, 700);