const board = document.getElementById('board');
const resetBtn = document.getElementById('reset-btn');
const tempoTxt = document.getElementById('tempo');
const rankingLista = document.getElementById('ranking-lista');

// Declaração de áudio
const somClick = new Audio('click.mp3');
const somMatch = new Audio('match.mp3');

// Força o desbloqueio do áudio no primeiro clique na página
window.addEventListener('click', function() {
    somClick.play().then(() => somClick.pause()).catch(() => {});
    somMatch.play().then(() => somMatch.pause()).catch(() => {});
}, { once: true });

const imagens = [
    'https://drive.google.com/thumbnail?id=1HpR6MdyfZZQ29vyzEqYYbXmv4SzvTU8M&sz=w500', 'https://drive.google.com/thumbnail?id=1HpR6MdyfZZQ29vyzEqYYbXmv4SzvTU8M&sz=w500',
    'https://drive.google.com/thumbnail?id=18gjfhDWjBTQD9vGlrJDo4Tmti4_F5C4L&sz=w500', 'https://drive.google.com/thumbnail?id=18gjfhDWjBTQD9vGlrJDo4Tmti4_F5C4L&sz=w500',
    'https://drive.google.com/thumbnail?id=1Wg9pV6kexNZEgjrbzrlTHotG4xucfnM_&sz=w500', 'https://drive.google.com/thumbnail?id=1Wg9pV6kexNZEgjrbzrlTHotG4xucfnM_&sz=w500',
    'https://drive.google.com/thumbnail?id=1LDl_6uQhO1ISzHPbVXG5s3uNvkZLwOZ9&sz=w500', 'https://drive.google.com/thumbnail?id=1LDl_6uQhO1ISzHPbVXG5s3uNvkZLwOZ9&sz=w500',
    'https://drive.google.com/thumbnail?id=17scWxEfWkfRDYcNXtSasi9gPzYnJr5wX&sz=w500', 'https://drive.google.com/thumbnail?id=17scWxEfWkfRDYcNXtSasi9gPzYnJr5wX&sz=w500',
    'https://drive.google.com/thumbnail?id=1LxX_3b_Y7bFneR5N29y2PdMPMc2QIDz7&sz=w500', 'https://drive.google.com/thumbnail?id=1LxX_3b_Y7bFneR5N29y2PdMPMc2QIDz7&sz=w500',
    'https://drive.google.com/thumbnail?id=1U5ua7H4CSySt-WUjsz49gpLxw6h_bPQs&sz=w500', 'https://drive.google.com/thumbnail?id=1U5ua7H4CSySt-WUjsz49gpLxw6h_bPQs&sz=w500',
    'https://drive.google.com/thumbnail?id=1MJDpOmX93o8AsK3jYtDJUMG3mHWaCsTx&sz=w500', 'https://drive.google.com/thumbnail?id=1MJDpOmX93o8AsK3jYtDJUMG3mHWaCsTx&sz=w500',
    'https://drive.google.com/thumbnail?id=1oPGtZr0PcqcS6-gsZMziqTasAaJR-BRI&sz=w500', 'https://drive.google.com/thumbnail?id=1oPGtZr0PcqcS6-gsZMziqTasAaJR-BRI&sz=w500',
    'https://drive.google.com/thumbnail?id=1q0uuv5rFjkDHKcP4mFgbLtQlwDM4r3FX&sz=w500', 'https://drive.google.com/thumbnail?id=1q0uuv5rFjkDHKcP4mFgbLtQlwDM4r3FX&sz=w500',
    'https://drive.google.com/thumbnail?id=1qo1vkftLsfVCbOSmN6Fzlz6HaTDrtBmE&sz=w500', 'https://drive.google.com/thumbnail?id=1qo1vkftLsfVCbOSmN6Fzlz6HaTDrtBmE&sz=w500',
    'https://drive.google.com/thumbnail?id=1XmugTFKz4atUFS58RuC3W6hkbCNsV_Jj&sz=w500', 'https://drive.google.com/thumbnail?id=1XmugTFKz4atUFS58RuC3W6hkbCNsV_Jj&sz=w500',
    'https://drive.google.com/thumbnail?id=1lAkBHUU8KD3OWtaXucRd_GfeMaTsdne8&sz=w500', 'https://drive.google.com/thumbnail?id=1lAkBHUU8KD3OWtaXucRd_GfeMaTsdne8&sz=w500',
    'https://drive.google.com/thumbnail?id=1VgQ2dmEU0cknS7pTI3ONC1drBDDccEz8&sz=w500', 'https://drive.google.com/thumbnail?id=1VgQ2dmEU0cknS7pTI3ONC1drBDDccEz8&sz=w500',
    'https://drive.google.com/thumbnail?id=1KXf22JfFr4ZR-edqMIBIDpXVZDLKVLHi&sz=w500', 'https://drive.google.com/thumbnail?id=1KXf22JfFr4ZR-edqMIBIDpXVZDLKVLHi&sz=w500',
    'https://drive.google.com/thumbnail?id=16m0_afZSqHGCRHTt60FbtPJzR7iQMO5z&sz=w500', 'https://drive.google.com/thumbnail?id=16m0_afZSqHGCRHTt60FbtPJzR7iQMO5z&sz=w500',
    'https://drive.google.com/thumbnail?id=1It2Uv6B1LcpJUMzVHj9UlEY2jr8NW720&sz=w500', 'https://drive.google.com/thumbnail?id=1It2Uv6B1LcpJUMzVHj9UlEY2jr8NW720&sz=w500',
    'https://drive.google.com/thumbnail?id=1WgLWz2jPbYBkeoy6XgnPHQMSxR5nD-iE&sz=w500', 'https://drive.google.com/thumbnail?id=1WgLWz2jPbYBkeoy6XgnPHQMSxR5nD-iE&sz=w500',
    'https://drive.google.com/thumbnail?id=1Sv3n3Fs70vM76pQ8SpRJkBogC2rxBr4g&sz=w500', 'https://drive.google.com/thumbnail?id=1Sv3n3Fs70vM76pQ8SpRJkBogC2rxBr4g&sz=w500',
    'https://drive.google.com/thumbnail?id=1-7kInqcVRC-ga7nsA-fZF8MnFgoj9i0E&sz=w500', 'https://drive.google.com/thumbnail?id=1-7kInqcVRC-ga7nsA-fZF8MnFgoj9i0E&sz=w500',
    'https://drive.google.com/thumbnail?id=17cALDS6yyAVTBjItPj3vO1hgmmOi9B6g&sz=w500', 'https://drive.google.com/thumbnail?id=17cALDS6yyAVTBjItPj3vO1hgmmOi9B6g&sz=w500',
    'https://drive.google.com/thumbnail?id=1n1Iy6k-2eLp5lIBYsxwCsU4xUS4her6B&sz=w500', 'https://drive.google.com/thumbnail?id=1n1Iy6k-2eLp5lIBYsxwCsU4xUS4her6B&sz=w500',
    'https://drive.google.com/thumbnail?id=1uU3EQru5uI9EBtsaVcieG58Ltj-cEt3M&sz=w500', 'https://drive.google.com/thumbnail?id=1uU3EQru5uI9EBtsaVcieG58Ltj-cEt3M&sz=w500',
    'https://drive.google.com/thumbnail?id=1-GyfijyvvX2Ikp3j8kq5IxatHDpMTdvZ&sz=w500', 'https://drive.google.com/thumbnail?id=1-GyfijyvvX2Ikp3j8kq5IxatHDpMTdvZ&sz=w500',
    'https://drive.google.com/thumbnail?id=1KZX43-LEXFo4kn4J0-Mzl8m3M9TdpKvu&sz=w500', 'https://drive.google.com/thumbnail?id=1KZX43-LEXFo4kn4J0-Mzl8m3M9TdpKvu&sz=w500',
    'https://drive.google.com/thumbnail?id=1PYodPQPqPqVs6z7OELvbZefnMxGjLcov&sz=w500', 'https://drive.google.com/thumbnail?id=1PYodPQPqPqVs6z7OELvbZefnMxGjLcov&sz=w500'
];

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let segundos = 0, cronometro, jogoIniciado = false, acertos = 0;

function carregarRanking() {
    let temposSalvos = JSON.parse(localStorage.getItem('librasGameRanking')) || [];
    rankingLista.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const li = document.createElement('li');
        if (temposSalvos[i]) {
            let min = Math.floor(temposSalvos[i] / 60);
            let seg = temposSalvos[i] % 60;
            li.innerHTML = `<span>${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}</span>`;
        } else {
            li.innerHTML = `<span>--:--</span>`;
        }
        rankingLista.appendChild(li);
    }
}

function salvarNovoTempo(tempoFinalSegundos) {
    let temposSalvos = JSON.parse(localStorage.getItem('librasGameRanking')) || [];
    temposSalvos.push(tempoFinalSegundos);
    temposSalvos.sort((a, b) => a - b);
    if (temposSalvos.length >= 5) {
        localStorage.setItem('librasGameRanking', JSON.stringify(temposSalvos));
        carregarRanking();
        setTimeout(() => {
            alert("🏆 TOP 5 preenchido! O ranking será zerado.");
            localStorage.removeItem('librasGameRanking');
            carregarRanking();
        }, 1000);
    } else {
        localStorage.setItem('librasGameRanking', JSON.stringify(temposSalvos));
        carregarRanking();
    }
}

function iniciaCronometro() {
    clearInterval(cronometro);
    cronometro = setInterval(() => {
        segundos++;
        tempoTxt.innerText = `${String(Math.floor(segundos / 60)).padStart(2, '0')}:${String(segundos % 60).padStart(2, '0')}`;
    }, 1000);
}

function initGame() {
    board.innerHTML = ''; 
    hasFlippedCard = false; lockBoard = false;
    firstCard = null; secondCard = null;
    segundos = 0; acertos = 0; jogoIniciado = false;
    clearInterval(cronometro);
    tempoTxt.innerText = "00:00";
    carregarRanking();
    const shuffledImgs = imagens.sort(() => Math.random() - 0.5);
    shuffledImgs.forEach(linkDaImagem => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.imagem = linkDaImagem;
        card.innerHTML = `<div class="card-back">?</div><div class="card-front"><img src="${linkDaImagem}" class="img-interna-carta"></div>`;
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard || this === firstCard) return;
    somClick.currentTime = 0; somClick.play();
    if (!jogoIniciado) { jogoIniciado = true; iniciaCronometro(); }
    this.classList.add('flip');
    if (!hasFlippedCard) { hasFlippedCard = true; firstCard = this; return; }
    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.imagem === secondCard.dataset.imagem;
    if (isMatch) {
        somMatch.currentTime = 0; somMatch.play();
        disableCards();
        acertos++;
        if (acertos === 26) {
            clearInterval(cronometro);
            const tempoFinal = segundos;
            setTimeout(() => { alert(`Parabéns! Tempo: ${tempoTxt.innerText}`); salvarNovoTempo(tempoFinal); }, 500);
        }
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    resetTurn();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetTurn();
    }, 1200); 
}

function resetTurn() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

resetBtn.addEventListener('click', initGame);
initGame();