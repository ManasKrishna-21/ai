import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

// Win patterns for 3x3
const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export default function Activity9() {
  const { markComplete } = useProgress(config.id);
  
  const [board, setBoard] = useState(Array(9).fill(null));
  const [playerTurn, setPlayerTurn] = useState(true); // true = X (User), false = O (AI)
  
  const [aiState, setAiState] = useState('idle'); // 'idle', 'thinking'
  const [aiLog, setAiLog] = useState("> Waiting for your move...");
  
  const [winner, setWinner] = useState(null); // 'X', 'O', 'Draw', null
  const [isFinished, setIsFinished] = useState(false);

  const checkWinner = (squares) => {
    for (let i = 0; i < WIN_PATTERNS.length; i++) {
      const [a, b, c] = WIN_PATTERNS[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (!squares.includes(null)) return 'Draw';
    return null;
  };

  const handleCellClick = (index) => {
    if (board[index] || winner || !playerTurn) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    
    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setPlayerTurn(false);
      triggerAiMove(newBoard);
    }
  };

  const triggerAiMove = (currentBoard) => {
    setAiState('thinking');
    setAiLog("> Analyzing board...\n> Scanning rules...");

    setTimeout(() => {
      // AI Logic:
      // 1. Can I win?
      // 2. Can I block?
      // 3. Take center.
      // 4. Take random.
      let move = -1;
      let reason = "";

      const findWinningMove = (player) => {
        for (let i = 0; i < WIN_PATTERNS.length; i++) {
          const [a, b, c] = WIN_PATTERNS[i];
          if (currentBoard[a] === player && currentBoard[b] === player && !currentBoard[c]) return c;
          if (currentBoard[a] === player && currentBoard[c] === player && !currentBoard[b]) return b;
          if (currentBoard[b] === player && currentBoard[c] === player && !currentBoard[a]) return a;
        }
        return -1;
      };

      // Rule 1: Win
      move = findWinningMove('O');
      if (move !== -1) {
        reason = "> Rule 1: I can win! Taking square.";
      } else {
        // Rule 2: Block
        move = findWinningMove('X');
        if (move !== -1) {
          reason = "> Rule 2: You are about to win! Blocking you.";
        } else {
          // Rule 3: Center
          if (!currentBoard[4]) {
            move = 4;
            reason = "> Rule 3: Center is free. Good strategy.";
          } else {
            // Rule 4: Random free space
            const freeSpaces = currentBoard.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
            move = freeSpaces[Math.floor(Math.random() * freeSpaces.length)];
            reason = "> Rule 4: Picking a random empty square.";
          }
        }
      }

      setAiLog(reason);
      
      const newBoard = [...currentBoard];
      newBoard[move] = 'O';
      setBoard(newBoard);
      
      const gameWinner = checkWinner(newBoard);
      if (gameWinner) {
        setWinner(gameWinner);
      } else {
        setPlayerTurn(true);
      }
      setAiState('idle');

    }, 1500);
  };

  useEffect(() => {
    if (winner) {
      if (winner === 'X' || winner === 'Draw') {
        // We consider Draw a success against AI
        setTimeout(() => {
          setIsFinished(true);
          markComplete();
        }, 1500);
      }
    }
  }, [winner, markComplete]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setPlayerTurn(true);
    setAiLog("> Waiting for your move...");
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 AI Strategist! 🎉</h2>
            <p>You learned how game AI uses rules to play against you.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>You are X. Try to win or force a draw against the AI.</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.boardPanel}>
          <div className={styles.ticTacToeBoard}>
            {board.map((cell, index) => (
              <div 
                key={index} 
                className={`${styles.cell} ${cell ? styles[cell] : ''} ${cell ? styles.occupied : ''}`}
                onClick={() => handleCellClick(index)}
              >
                {cell}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.aiPanel}>
          <div className={`${styles.robotFace} ${styles[aiState]}`}>
            🤖
          </div>
          
          <h4 style={{ margin: 0, color: 'var(--text-secondary)' }}>AI Logic Engine</h4>
          
          <div className={styles.aiConsole}>
            {aiLog.split('\n').map((line, i) => <div key={i}>{line}</div>)}
          </div>

          {winner && (
             <button className={styles.btnReset} onClick={resetGame}>Play Again</button>
          )}
        </div>

        {winner && (
          <div className={`${styles.feedback} ${winner === 'X' ? styles.success : winner === 'Draw' ? styles.draw : styles.error}`}>
            {winner === 'X' ? 'You Win!' : winner === 'O' ? 'AI Wins!' : 'It\'s a Draw!'}
          </div>
        )}

      </div>
    </div>
  );
}
