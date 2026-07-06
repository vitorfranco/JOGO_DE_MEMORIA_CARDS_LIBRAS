<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jogo do Cerco - Professor Vitor Franco</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f0f2f5;
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 0;
            padding: 20px;
            min-height: 100vh;
            position: relative;
        }

        /* --- PADRONIZAÇÃO DOS CARTÕES (CABEÇALHO, JOGADORES E TABULEIRO) --- */
        .header-container, .players-container, .game-card-container {
            width: 100%;
            max-width: 850px;
            background-color: #ffffff;
            box-sizing: border-box;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        /* --- CABEÇALHO DA MARCA --- */
        .header-container {
            padding: 20px;
            border-radius: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        .header-left {
            display: flex;
            flex-direction: column;
            gap: 12px;
            flex-grow: 1;
        }

        .professor-title {
            font-size: 2.2rem;
            font-weight: 900;
            color: #1a5276;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .tags-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        .tag {
            background-color: #ebf5fb;
            color: #2c3e50;
            font-size: 0.75rem;
            font-weight: bold;
            padding: 6px 16px;
            border-radius: 20px;
            border: 1px solid #d4e6f1;
            text-transform: uppercase;
        }

        .social-row {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 5px;
        }

        .social-box {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 1.1rem;
            font-weight: bold;
            padding: 8px 20px;
            border-radius: 25px;
            text-decoration: none;
        }

        .social-kwai {
            border: 1px solid #3498db;
            color: #000000;
            background-color: #ffffff;
        }

        .social-instagram {
            border: 1px solid #f5b7b1;
            color: #b03a2e;
            background-color: #ffffff;
        }

        .header-right img {
            width: 110px;
            height: 140px;
            object-fit: contain;
            border: 1px solid #3498db;
            background-color: #ffffff;
        }

        /* --- PAINEL DOS JOGADORES --- */
        .players-container {
            padding: 15px 20px;
            border-radius: 12px;
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
        }

        .player-input-group {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .player-input-group label {
            font-size: 0.85rem;
            font-weight: bold;
        }

        .label-azul { color: #2980b9; }
        .label-vermelho { color: #c0392b; }

        .player-input-group input {
            padding: 10px;
            font-size: 1rem;
            border: 1px solid #d5dbdb;
            border-radius: 6px;
            background-color: #ffffff;
            outline: none;
            transition: border 0.2s;
        }

        /* --- CARTÃO REAL DO JOGO (SIMETRIA COMPLETA COM OS DE CIMA) --- */
        .game-card-container {
            padding: 25px;
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        #status {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 25px;
            padding: 8px 25px;
            border-radius: 20px;
            background-color: #ffffff;
            text-align: center;
        }

        .vez-p1 { color: #e74c3c; border: 2px solid #e74c3c; }
        .vez-p2 { color: #3498db; border: 2px solid #3498db; }

        canvas {
            background-color: #f8f9f9; /* Fundo leve para destacar o tabuleiro dentro do cartão */
            border-radius: 10px;
            border: 1px solid #eaeded;
            cursor: pointer;
        }

        button.btn-restart {
            margin-top: 25px;
            padding: 12px 35px;
            font-size: 1rem;
            font-weight: bold;
            background-color: #2ecc71;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.2s;
        }

        button.btn-restart:hover {
            background-color: #27ae60;
        }

        /* --- TELA DE GAME OVER --- */
        .game-over-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.75);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.4s ease;
        }

        .game-over-overlay.show {
            opacity: 1;
            pointer-events: auto;
        }

        .game-over-card {
            background-color: #ffffff;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            text-align: center;
            max-width: 420px;
            width: 90%;
            display: flex;
            flex-direction: column;
            align-items: center;
            transform: scale(0.7);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .game-over-overlay.show .game-over-card {
            transform: scale(1);
        }

        .game-over-title {
            font-size: 2.6rem;
            font-weight: 900;
            color: #e74c3c;
            margin: 0 0 15px 0;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .game-over-avatar {
            width: 130px;
            height: auto;
            margin-bottom: 15px;
            object-fit: contain;
        }

        .game-over-winner {
            font-size: 1.3rem;
            color: #2c3e50;
            margin-bottom: 25px;
            font-weight: 600;
            line-height: 1.4;
        }

        .winner-name {
            font-weight: bold;
            padding: 6px 16px;
            border-radius: 10px;
            color: white;
            display: inline-block;
            margin-top: 8px;
        }

        .bg-vencedor-vermelho { background-color: #e74c3c; }
        .bg-vencedor-azul { background-color: #3498db; }

        .btn-play-again {
            padding: 12px 35px;
            font-size: 1.1rem;
            font-weight: bold;
            background-color: #3498db;
            color: white;
            border: none;
            border-radius: 30px;
            cursor: pointer;
            box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
            transition: all 0.2s;
        }

        .btn-play-again:hover {
            background-color: #2980b9;
            transform: translateY(-2px);
            box-shadow: 0 6px 15px rgba(52, 152, 219, 0.4);
        }
    </style>
</head>
<body>

    <!-- CABEÇALHO DA MARCA -->
    <div class="header-container">
        <div class="header-left">
            <h1 class="professor-title">Professor Vitor Franco</h1>
            <div class="tags-row">
                <div class="tag">Educação Digital</div>
                <div class="tag">Robótica Educacional</div>
                <div class="tag">Informática Educacional</div>
            </div>
            <div class="social-row">
                <div class="social-box social-kwai">🎵 @vitor.franco.professor</div>
                <div class="social-box social-instagram">📷 @vitorprofe</div>
            </div>
        </div>
        <div class="header-right">
            <img src="avatar_atualizado_FT.PNG" alt="Avatar Professor">
        </div>
    </div>

    <!-- PAINEL IDENTIFICADOR DE ALUNOS -->
    <div class="players-container">
        <div class="player-input-group">
            <label class="label-azul">Jogador Azul</label>
            <input type="text" id="nomeP2" value="Aluno 1" oninput="atualizarStatus()">
        </div>
        <div class="player-input-group">
            <label class="label-vermelho">Jogador Vermelho</label>
            <input type="text" id="nomeP1" value="Aluno 2" oninput="atualizarStatus()">
        </div>
    </div>

    <!-- NOVO CARTÃO BRANCO INTEGRADO (AGORA COMBINA PERFEITAMENTE COM OS DE CIMA) -->
    <div class="game-card-container">
        <div id="status" class="vez-p1">Vez de: Aluno 2 (Vermelho)</div>
        <canvas id="tabuleiro" width="400" height="600"></canvas>
        <button class="btn-restart" onclick="reiniciarJogo()">Reiniciar Partida</button>
    </div>

    <!-- TELA DE GAME OVER COM AVATAR INTEGRADO -->
    <div id="gameOverScreen" class="game-over-overlay">
        <div class="game-over-card">
            <h2 class="game-over-title">Fim de Jogo!</h2>
            <img src="avatar_atualizado_FT.PNG" class="game-over-avatar" alt="Professor Vitor Franco">
            <p id="winnerMessage" class="game-over-winner">O jogador X venceu!</p>
            <button class="btn-play-again" onclick="reiniciarJogo()">Jogar Novamente</button>
        </div>
    </div>

<script>
    const canvas = document.getElementById('tabuleiro');
    const ctx = canvas.getContext('2d');
    const statusDiv = document.getElementById('status');
    const inputP1 = document.getElementById('nomeP1');
    const inputP2 = document.getElementById('nomeP2');
    const gameOverScreen = document.getElementById('gameOverScreen');
    const winnerMessage = document.getElementById('winnerMessage');

    const pontos = {
        0: { x: 50,  y: 50,  peca: 1 },
        1: { x: 200, y: 50,  peca: 1 },
        2: { x: 350, y: 50,  peca: 1 },
        3: { x: 200, y: 180, peca: 0 },
        4: { x: 350, y: 300, peca: 0 },
        5: { x: 200, y: 420, peca: 0 },
        6: { x: 50,  y: 550, peca: 2 },
        7: { x: 200, y: 550, peca: 2 },
        8: { x: 350, y: 550, peca: 2 }
    };

    const conexoes = {
        0: [1, 3],
        1: [0, 2, 3],
        2: [1],
        3: [0, 1, 4, 5],
        4: [3, 5],
        5: [3, 4, 6, 7],
        6: [5, 7],
        7: [5, 6, 8],
        8: [7]
    };

    let turno = 1; 
    let noSelecionado = null;
    let jogoAtivo = true;

    function desenharTabuleiro() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";

        for (let de in conexoes) {
            let vizinhos = conexoes[de];
            let p1 = pontos[de];
            vizinhos.forEach(para => {
                let p2 = pontos[para];
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            });
        }

        for (let id in pontos) {
            let p = pontos[id];

            ctx.beginPath();
            ctx.arc(p.x, p.y, 14, 0, Math.PI * 2);
            ctx.fillStyle = "#000000";
            ctx.fill();

            if (p.peca !== 0) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);
                ctx.fillStyle = p.peca === 1 ? "#e74c3c" : "#3498db";
                ctx.fill();
                ctx.lineWidth = 3;
                ctx.strokeStyle = "#ffffff";
                ctx.stroke();

                if (noSelecionado === id) {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 26, 0, Math.PI * 2);
                    ctx.strokeStyle = "#f1c40f";
                    ctx.lineWidth = 4;
                    ctx.stroke();
                }
            }
        }
    }

    function obterNoPorClique(x, y) {
        for (let id in pontos) {
            let p = pontos[id];
            let distancia = Math.sqrt((x - p.x)**2 + (y - p.y)**2);
            if (distancia < 25) return id;
        }
        return null;
    }

    function temMovimentosValidos(jogador) {
        for (let id in pontos) {
            if (pontos[id].peca === jogador) {
                let vizinhos = conexoes[id];
                for (let v of vizinhos) {
                    if (pontos[v].peca === 0) return true;
                }
            }
        }
        return false;
    }

    function atualizarStatus() {
        if (!jogoAtivo) return;
        
        const nomeP1 = inputP1.value.trim() || "Aluno 2";
        const nomeP2 = inputP2.value.trim() || "Aluno 1";

        if (turno === 1) {
            statusDiv.innerText = `Vez de: ${nomeP1} (Vermelho)`;
            statusDiv.className = "vez-p1";
        } else {
            statusDiv.innerText = `Vez de: ${nomeP2} (Azul)`;
            statusDiv.className = "vez-p2";
        }
    }

    canvas.addEventListener('click', function(e) {
        if (!jogoAtivo) return;

        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        let noClicado = obterNoPorClique(mouseX, mouseY);

        if (noClicado !== null) {
            let p = pontos[noClicado];

            if (p.peca === turno) {
                noSelecionado = noClicado;
            } 
            else if (p.peca === 0 && noSelecionado !== null) {
                if (conexoes[noSelecionado].includes(parseInt(noClicado))) {
                    pontos[noClicado].peca = turno;
                    pontos[noSelecionado].peca = 0;
                    noSelecionado = null;

                    turno = turno === 1 ? 2 : 1;
                    atualizarStatus();

                    if (!temMovimentosValidos(turno)) {
                        const nomeP1 = inputP1.value.trim() || "Aluno 2";
                        const nomeP2 = inputP2.value.trim() || "Aluno 1";
                        
                        let vencedor, classeCor;
                        if (turno === 1) {
                            vencedor = nomeP2;
                            classeCor = "bg-vencedor-azul";
                        } else {
                            vencedor = nomeP1;
                            classeCor = "bg-vencedor-vermelho";
                        }
                        
                        statusDiv.innerText = "Partida Encerrada!";
                        
                        winnerMessage.innerHTML = `Vitória incrível do jogador:<br><span class="winner-name ${classeCor}">${vencedor}</span>`;
                        gameOverScreen.classList.add('show');
                        
                        jogoAtivo = false;
                    }
                }
            }
            desenharTabuleiro();
        }
    });

    function reiniciarJogo() {
        pontos[0].peca = 1; pontos[1].peca = 1; pontos[2].peca = 1;
        pontos[3].peca = 0; pontos[4].peca = 0; pontos[5].peca = 0;
        pontos[6].peca = 2; pontos[7].peca = 2; pontos[8].peca = 2;

        turno = 1;
        noSelecionado = null;
        jogoAtivo = true;
        
        gameOverScreen.classList.remove('show');
        
        atualizarStatus();
        desenharTabuleiro();
    }

    desenharTabuleiro();
</script>
</body>
</html>
