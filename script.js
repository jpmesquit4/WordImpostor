const gameState = {
  players: [],
  words: { main: "", impostor: "" },
  impostorIndex: null,
  currentPlayerIndex: 0,
  votes: [],
  scores: {}
};

const wordPairs = [
["Relógio", "Micro-ondas"],
["Janela", "Tela"],
["Chave", "Senha"],
["Espelho", "Câmera"],
["Livro", "Controle remoto"],
["Cadeira", "Carro"],
["Sapato", "Pneu"],
["Guarda-chuva", "Protetor solar"],
["Geladeira", "Cofre"],
["Mochila", "HD externo"],
["Lanterna", "Celular"],
["Fogão", "Ferro de passar"],
["Televisão", "Aquário"],
["Cama", "Rede"],
["Porta", "Aplicativo"],
["Óculos", "Binóculo"],
["Copo", "Garrafa térmica"],
["Bicicleta", "Esteira"],
["Drone", "Elevador"],
["Quadro", "Monitor"],
["Bolsa", "Caixa forte"],
["Chuveiro", "Mangueira"],
["Papel", "Tela touch"],
["Caderno", "Tablet"],
["Caneta", "Teclado"],
["Fone", "Protetor auricular"],
["Máscara", "Óculos escuros"],
["Capacete", "Senha"],
["Interruptor", "Botão"],
["Tomada", "Entrada USB"],
["Escada", "Zoom"],
["Mapa", "Espelho retrovisor"],
["Câmera", "Olho mágico"],
["Controle", "Volante"],
["Mala", "Carrinho de compras"],
["Relógio", "Semáforo"],
["Balde", "Nuvem"],
["Chave inglesa", "Editor de texto"],
["Livro", "GPS"],
["Vaso", "Pendrive"],
["Fita adesiva", "Senha"],
["Envelope", "Notificação"],
["Carteira", "Nuvem digital"],
["Armário", "Servidor"],
["Janela", "Portal"],
["Portão", "Firewall"],
["Cofre", "Criptografia"],
["Etiqueta", "Ícone"],
["Controle remoto", "Aplicativo"],
["Espelho", "Selfie"],
["Raquete", "Mouse"],
["Bola", "Cursor"],
["Apito", "Notificação"],
["Rede", "Wi-Fi"],
["Campo", "Interface"],
["Uniforme", "Avatar"],
["Capacete", "Antivírus"],
["Luva", "Touchscreen"],
["Trave", "Barra de progresso"],
["Cronômetro", "Timer"],
["Chaleira", "Servidor"],
["Geladeira", "Banco de dados"],
["Fogão", "Processador"],
["Micro-ondas", "Cache"],
["Freezer", "Backup"],
["Panela", "Memória"],
["Filtro", "Firewall"],
["Torneira", "Streaming"],
["Cano", "Cabo"],
["Caixa d’água", "Nuvem"],
["Espelho", "Histórico"],
["Diário", "Log"],
["Relógio", "Agenda"],
["Agenda", "Notificação"],
["Alarme", "Lembrete"],
["Campainha", "Push"],
["Telefone", "Chat"],
["Carta", "Email"],
["Envelope", "Inbox"],
["Caixa", "Arquivo"],
["Óculos", "Filtro"],
["Janela", "Lente"],
["Cortina", "Privacidade"],
["Porta", "Login"],
["Chave", "Token"],
["Cadeado", "Senha"],
["Muro", "Firewall"],
["Cerca", "Permissão"],
["Placa", "Aviso"],
["Semáforo", "Regra"]
];

function createPlayerInputs() {
  const num = parseInt(document.getElementById("numPlayers").value);
  const container = document.getElementById("playerInputs");

  // valida número de jogadores
  if (!num || num < 2) {
    alert("Digite uma quantidade válida de jogadores.");
    return;
  }

  container.innerHTML = "";

  for (let i = 0; i < num; i++) {
    container.innerHTML += `
      <input 
        placeholder="Jogador ${i + 1}" 
        id="player-${i}"
        class="player-input"
      />
    `;
  }

  container.innerHTML += `
    <button onclick="startGame(${num})">
      Começar
    </button>
  `;
}

function startGame(num) {

  gameState.players = [];

  for (let i = 0; i < num; i++) {

    const input = document.getElementById(`player-${i}`);
    const name = input.value.trim();

    // valida nome vazio
    if (name === "") {
      alert(`Digite o nome do Jogador ${i + 1}`);
      input.focus();
      return;
    }

    gameState.players.push(name);
    gameState.scores[name] = 0;
  }

  document.getElementById("setup").classList.add("hidden");

  setupGame();
  showCardScreen();
}

function setupGame() {
  const pair = wordPairs[Math.floor(Math.random() * wordPairs.length)];

  gameState.words.main = pair[0];
  gameState.words.impostor = pair[1];

  gameState.impostorIndex = Math.floor(Math.random() * gameState.players.length);
}

function showCardScreen() {
  document.getElementById("setup").classList.add("hidden");
  document.getElementById("cardScreen").classList.remove("hidden");

  updateCard();
}

function updateCard() {
  const player = gameState.players[gameState.currentPlayerIndex];
  document.getElementById("playerName").innerText = player;
}

function revealWord() {
  const index = gameState.currentPlayerIndex;

  let word = gameState.words.main;

  if (index === gameState.impostorIndex) {
    word = gameState.words.impostor;
  }

  document.getElementById("cardBack").innerText = word;

  document.getElementById("card").classList.add("flipped");
}

function hideWord() {
  document.getElementById("card").classList.remove("flipped");
}

function nextPlayer() {
  gameState.currentPlayerIndex++;

  if (gameState.currentPlayerIndex >= gameState.players.length) {
    startVoting();
    return;
  }

  updateCard();
}

function startVoting() {
  document.getElementById("cardScreen").classList.add("hidden");
  document.getElementById("votingScreen").classList.remove("hidden");

  gameState.currentPlayerIndex = 0;
  gameState.votes = [];

  showVoting();
}

function showVoting() {
  const voter = gameState.players[gameState.currentPlayerIndex];
  document.getElementById("votingPlayer").innerText = `${voter}, vote:`;

  const container = document.getElementById("voteOptions");
  container.innerHTML = "";

  gameState.players.forEach((p, index) => {
    container.innerHTML += `<button onclick="vote(${index})">${p}</button>`;
  });
}

function vote(index) {
  gameState.votes.push(index);
  gameState.currentPlayerIndex++;

  if (gameState.currentPlayerIndex >= gameState.players.length) {
    calculateResults();
    return;
  }

  showVoting();
}

function calculateResults() {
  const votesCount = {};

  gameState.votes.forEach(v => {
    votesCount[v] = (votesCount[v] || 0) + 1;
  });

  let mostVoted = null;
  let maxVotes = 0;

  for (let i in votesCount) {
    if (votesCount[i] > maxVotes) {
      maxVotes = votesCount[i];
      mostVoted = i;
    }
  }

  const resultText = document.getElementById("resultText");

  if (parseInt(mostVoted) === gameState.impostorIndex) {
    resultText.innerText = "Impostor descoberto! Era: " + gameState.players[gameState.impostorIndex];
  } else {
    const impostor = gameState.players[gameState.impostorIndex];
    resultText.innerText = `Impostor venceu! Era: ${impostor}`;
  }

  // troca de tela
  document.getElementById("votingScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");
}

function playAgain() {
  gameState.currentPlayerIndex = 0;
  gameState.votes = [];

  setupGame();

  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("cardScreen").classList.remove("hidden");

  updateCard();
}

function newGame() {
  gameState.players = [];
  gameState.votes = [];
  gameState.currentPlayerIndex = 0;

  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("setup").classList.remove("hidden");

  document.getElementById("playerInputs").innerHTML = "";
}

const card = document.getElementById("card");

// Segurar (mobile)
card.addEventListener("touchstart", revealWord);
card.addEventListener("touchend", hideWord);

// Clique (PC)
card.addEventListener("mousedown", revealWord);
card.addEventListener("mouseup", hideWord);

// Caso o dedo saia da tela
card.addEventListener("mouseleave", hideWord);
card.addEventListener("touchcancel", hideWord);

