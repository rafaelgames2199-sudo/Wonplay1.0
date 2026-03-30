// --- VARIÁVEIS DO PERSONAGEM ---
const player = document.getElementById('player');
const cenario = document.getElementById('cenario');

let posX = 100;
let posY = 250; // Altura padrão do chão
let pulosRestantes = 2; // Para o Pulo Duplo
let estaPulando = false;

// --- FUNÇÃO DE ATUALIZAÇÃO GERAL ---
function atualizarJogo() {
    player.style.left = posX + "px";
    player.style.top = posY + "px"; // Agora o Y também muda

    let cameraX = -posX + 150; 
    if (cameraX > 0) cameraX = 0;
    cenario.style.transform = `translateX(${cameraX}px)`;
}

// 1. COMANDO: MOVIMENTAÇÃO (DIREITA/ESQUERDA)
document.getElementById('btnDireita').onclick = () => { posX += 30; atualizarJogo(); };
document.getElementById('btnEsquerda').onclick = () => { if (posX > 0) posX -= 30; atualizarJogo(); };

// 2. COMANDO: ATACAR (X)
document.querySelector('.atacar').onclick = () => {
    player.style.filter = "brightness(2) contrast(2)"; // Efeito de brilho ao atacar
    player.style.transform = "scale(1.2) translateX(20px)"; // "Esticada" para frente
    
    setTimeout(() => {
        player.style.filter = "none";
        player.style.transform = "scale(1) translateX(0)";
    }, 150); // Volta ao normal após 0.15 segundos
    console.log("Atacando!");
};

// 3. COMANDO: PULO DUPLO (O)
document.querySelector('.pular').onclick = () => {
    if (pulosRestantes > 0) {
        pulosRestantes--;
        posY -= 100; // Sobe 100 pixels
        atualizarJogo();
        
        // Gravidade: faz ele cair de volta após o pulo
        setTimeout(() => {
            posY = 250; // Volta para o chão
            pulosRestantes = 2; // Reseta o pulo duplo ao tocar o chão
            atualizarJogo();
        }, 400); 
    }
};

// 4. COMANDO: SUBIR E DESCER (Y)
// Ideal para escadas ou mudar de plataforma
document.querySelector('.subirdecher').onclick = () => {
    if (posY === 250) {
        posY = 100; // Sobe para uma plataforma alta
    } else {
        posY = 250; // Desce para o chão
    }
    atualizarJogo();
};

// Iniciar
atualizarJogo();
