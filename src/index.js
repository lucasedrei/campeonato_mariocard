
const roundsPorPartida = 5;
const PONTOS_VITORIA = 3;
const PONTOS_EMPATE = 1;
const PONTOS_DERROTA = 0;

const players = [
  {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
    VITORIAS: 0,
    EMPATES: 0,
    DERROTAS: 0,
    ROUNDS_VENCIDOS: 0
  },
  {
    NOME: "Peach",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 2,
    PONTOS: 0,
    VITORIAS: 0,
    EMPATES: 0,
    DERROTAS: 0,
    ROUNDS_VENCIDOS: 0
  },
  {
    NOME: "Yoshi",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 4,
    PODER: 3,
    PONTOS: 0,
    VITORIAS: 0,
    EMPATES: 0,
    DERROTAS: 0,
    ROUNDS_VENCIDOS: 0
  },
  {
    NOME: "Bowser",
    VELOCIDADE: 5,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
    VITORIAS: 0,
    EMPATES: 0,
    DERROTAS: 0,
    ROUNDS_VENCIDOS: 0
  },
  {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
    VITORIAS: 0,
    EMPATES: 0,
    DERROTAS: 0,
    ROUNDS_VENCIDOS: 0
  },
  {
    NOME: "Donkey Kong",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
    VITORIAS: 0,
    EMPATES: 0,
    DERROTAS: 0,
    ROUNDS_VENCIDOS: 0
  }
];


function playRound(playerA, playerB) {
  // AQUI: Declaramos a variável ANTES do switch
  const blocos = ["RETA", "CURVA", "CONFRONTO"];
  const blocoSorteado = blocos[Math.floor(Math.random() * blocos.length)];

  const diceA = Math.floor(Math.random() * 6) + 1;
  const diceB = Math.floor(Math.random() * 6) + 1;
  
  let scoreA = 0;
  let scoreB = 0;

  // AQUI: O 'switch' pode usar 'blocoSorteado' sem problemas
  switch (blocoSorteado) {
    case "RETA":
      scoreA = diceA + playerA.VELOCIDADE;
      scoreB = diceB + playerB.VELOCIDADE;
      break;
    case "CURVA":
      scoreA = diceA + playerA.MANOBRABILIDADE;
      scoreB = diceB + playerB.MANOBRABILIDADE;
      break;
    case "CONFRONTO":
      scoreA = diceA + playerA.PODER;
      scoreB = diceB + playerB.PODER;
      
      if (scoreB > scoreA) {
          console.log(`${playerB.NOME} venceu o confronto, mas não há penalidade no campeonato.`);
      }
      break;
  }
  
  let winner = "TIE";
  if (scoreA > scoreB) {
    winner = "A";
  } else if (scoreB > scoreA) {
    winner = "B";
  }

  return {
    winner,
    scoreA,
    scoreB,
    block: blocoSorteado,
    diceA,
    diceB,
  };
}

function playMatch(playerA, playerB, rounds = roundsPorPartida) {
  let roundsWonA = 0;
  let roundsWonB = 0;

  for (let i = 0; i < rounds; i++) {
    const roundResult = playRound(playerA, playerB);

    console.log 

    if (roundResult.winner === "A") {
      roundsWonA++;
    } else if (roundResult.winner === "B") {
      roundsWonB++;
    }

let matchWinner = "TIE";
  if (roundsWonA > roundsWonB) {
    matchWinner = "A";
  } else if (roundsWonB > roundsWonA) {
    matchWinner = "B";
  }

  return {
    winner: matchWinner,
    roundsWonA,
    roundsWonB,
  };
}
}

function runChampionship(players) {
  // A. Gerar a agenda (Round-robin)
  for (let i = 0; i < players.length; i++) {
    for (let j = i + 1; j < players.length; j++) {
      const playerA = players[i];
      const playerB = players[j];

      console.log(`\n--- Partida: ${playerA.NOME} vs ${playerB.NOME} ---`);
      
      const matchSummary = playMatch(playerA, playerB);

      // C. Atualizar os pontos e estatísticas dos jogadores
      if (matchSummary.winner === "A") {
        playerA.PONTOS += PONTOS_VITORIA; // use VITORIA ou PONTOS_VITORIA
        playerA.VITORIAS++;
        playerB.DERROTAS++;
        console.log(`Vitória de ${playerA.NOME}!`);
      } else if (matchSummary.winner === "B") {
        playerB.PONTOS += PONTOS_VITORIA;
        playerB.VITORIAS++;
        playerA.DERROTAS++;
        console.log(`Vitória de ${playerB.NOME}!`);
      } else {
        playerA.PONTOS += PONTOS_EMPATE; // use EMPATE ou PONTOS_EMPATE
        playerB.PONTOS += PONTOS_EMPATE;
        playerA.EMPATES++;
        playerB.EMPATES++;
        console.log("Empate!");
      }

      // Atualizar os rounds vencidos
      playerA.ROUNDS_VENCIDOS += matchSummary.roundsWonA;
      playerB.ROUNDS_VENCIDOS += matchSummary.roundsWonB;
    }
  }

  // D. Ordenar a tabela e exibir
  players.sort((a, b) => {
    if (b.PONTOS !== a.PONTOS) return b.PONTOS - a.PONTOS;
    if (b.VITORIAS !== a.VITORIAS) return b.VITORIAS - a.VITORIAS;
    return b.ROUNDS_VENCIDOS - a.ROUNDS_VENCIDOS;
  });

  console.log("\n--- Classificação Final ---");
  console.table(players.map(player => ({
    Nome: player.NOME,
    Pts: player.PONTOS,
    V: player.VITORIAS,
    E: player.EMPATES,
    D: player.DERROTAS,
    Rounds: player.ROUNDS_VENCIDOS,
  })));
}

runChampionship(players);


