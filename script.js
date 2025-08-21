document.addEventListener('DOMContentLoaded', () => {
  const cells = Array.from(document.querySelectorAll('[data-cell]'));
  const gameStatus = document.getElementById('game-status');
  const restartBtn = document.getElementById('restartBtn');

  let currentPlayer = 'X';
  let gameActive = true;
  const boardState = Array(9).fill('');

  const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const turnEmoji = { X: '😎', O: '🤩' };
  const winEmoji  = { X: '🏆😎', O: '🏆🤩' };
  const loseMsg   = { X: 'Don’t worry O, you can do better next time! 💪',
                      O: 'Don’t worry X, you can do better next time! 💪' };

  cells.forEach((cell, index) => {
    cell.addEventListener('click', () => onCellClick(cell, index));
  });
  restartBtn.addEventListener('click', resetGame);

  function onCellClick(cell, index){
    if (!gameActive || boardState[index] !== '') return;

    boardState[index] = currentPlayer;
    cell.textContent = currentPlayer === 'X' ? '❌' : '⭕';
    cell.classList.add('taken');

    const winLine = getWinLine(currentPlayer);
    if (winLine){
      highlightWin(winLine);
      celebrateWin(currentPlayer);
      gameActive = false;
      return;
    }

    if (boardState.every(v => v !== '')){
      gameStatus.innerHTML = `It's a draw! 🤝<br>Both players are brilliant minds! 🧠`;
      gameActive = false;
      return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    gameStatus.textContent = `${turnEmoji[currentPlayer]} Player ${currentPlayer}'s turn`;
  }

  function getWinLine(player){
    for (const combo of winningCombinations){
      const [a,b,c] = combo;
      if (boardState[a] === player && boardState[b] === player && boardState[c] === player){
        return combo;
      }
    }
    return null;
  }

  function highlightWin(indices){
    indices.forEach(i => cells[i].classList.add('win'));
  }

  function celebrateWin(winner){
    const loser = winner === 'X' ? 'O' : 'X';
    gameStatus.innerHTML = `Player ${winner} wins! ${winEmoji[winner]}<br><small>${loseMsg[winner]}</small>`;

    // Confetti burst
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  function resetGame(){
    currentPlayer = 'X';
    gameActive = true;
    for (let i = 0; i < boardState.length; i++) boardState[i] = '';

    cells.forEach(cell => {
      cell.textContent = '';
      cell.classList.remove('taken','win');
    });

    gameStatus.textContent = `${turnEmoji[currentPlayer]} Player ${currentPlayer}'s turn`;
  }
});
