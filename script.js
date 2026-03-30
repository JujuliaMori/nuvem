function rain() {
    const container = document.querySelector('.container');
    const drop = document.createElement('div');
    
    // Configurações aleatórias para as gotas
    const left = Math.floor(Math.random() * 310);
    const width = Math.random() * 2;
    const duration = Math.random() * 0.5 + 0.5;

    drop.classList.add('drop');
    drop.style.left = left + 'px';
    drop.style.width = 0.5 + width + 'px';
    drop.style.animationDuration = duration + 's';

    container.appendChild(drop);

    // Remove a gota após a animação para não pesar o navegador
    setTimeout(() => {
        container.removeChild(drop);
    }, 1000);
}

// Cria uma nova gota a cada 50 milissegundos
setInterval(rain, 50);