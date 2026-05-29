import React, { useState, useEffect, useRef } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity20.config.json';
import styles from './Activity20.module.css';

const GRID_SIZE = 5;
const WIN_SCORE = 3;

// Helper to calculate pixel position for absolute positioning
const getPos = (r, c) => {
  // 60px cell + 4px gap = 64px per cell. 4px padding on grid.
  return {
    top: `${r * 60 + (r * 4) + 4}px`,
    left: `${c * 60 + (c * 4) + 4}px`
  };
};

export default function Activity20() {
  const { markComplete } = useProgress(config.id);
  
  const [score, setScore] = useState(0);
  const [player, setPlayer] = useState({ r: 4, c: 2 }); // Start bottom center
  const [enemy, setEnemy] = useState({ r: 1, c: 0, dir: 1 }); // Enemy moves left/right on row 1
  const [coin, setCoin] = useState({ r: 0, c: 2 });
  
  const [gameState, setGameState] = useState('playing'); // 'playing', 'won', 'lost'
  const [feedback, setFeedback] = useState(null);
  
  const gameLoopRef = useRef(null);

  // Enemy movement loop
  useEffect(() => {
    if (gameState !== 'playing') return;
    
    gameLoopRef.current = setInterval(() => {
      setEnemy(prev => {
        let newC = prev.c + prev.dir;
        let newDir = prev.dir;
        
        if (newC >= GRID_SIZE - 1) {
          newC = GRID_SIZE - 1;
          newDir = -1; // reverse
        } else if (newC <= 0) {
          newC = 0;
          newDir = 1; // reverse
        }
        
        return { r: prev.r, c: newC, dir: newDir };
      });
    }, 800);

    return () => clearInterval(gameLoopRef.current);
  }, [gameState]);

  // Collision detection (Player vs Enemy, Player vs Coin)
  useEffect(() => {
    if (gameState !== 'playing') return;

    // Check Enemy Collision
    if (player.r === enemy.r && player.c === enemy.c) {
      setGameState('lost');
      setFeedback({ type: 'error', msg: 'Game Over! The alien caught you.' });
      return;
    }

    // Check Coin Collision
    if (player.r === coin.r && player.c === coin.c) {
      const newScore = score + 1;
      setScore(newScore);
      
      if (newScore >= WIN_SCORE) {
        setGameState('won');
        setFeedback({ type: 'success', msg: '🎉 You Win! You collected all the coins.' });
        setTimeout(() => {
          markComplete();
        }, 1500);
      } else {
        // Spawn new coin
        spawnCoin(player.r, player.c);
      }
    }
  }, [player, enemy, coin, score, gameState, markComplete]);

  const spawnCoin = (plrR, plrC) => {
    let newR, newC;
    do {
      newR = Math.floor(Math.random() * GRID_SIZE);
      newC = Math.floor(Math.random() * GRID_SIZE);
    } while ((newR === plrR && newC === plrC) || (newR === enemy.r)); // don't spawn on player or enemy row
    
    setCoin({ r: newR, c: newC });
  };

  const movePlayer = (dr, dc) => {
    if (gameState !== 'playing') return;
    
    setPlayer(prev => {
      const newR = Math.max(0, Math.min(GRID_SIZE - 1, prev.r + dr));
      const newC = Math.max(0, Math.min(GRID_SIZE - 1, prev.c + dc));
      return { r: newR, c: newC };
    });
  };

  // Keyboard support for WASD/Arrows
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing') return;
      
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') movePlayer(-1, 0);
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') movePlayer(1, 0);
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') movePlayer(0, -1);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') movePlayer(0, 1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  const handleReset = () => {
    setScore(0);
    setPlayer({ r: 4, c: 2 });
    setEnemy({ r: 1, c: 0, dir: 1 });
    setCoin({ r: 0, c: 2 });
    setGameState('playing');
    setFeedback(null);
  };

  if (gameState === 'won' && !feedback) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Grade 2 Completed! 🎉</h2>
            <p>You combined Variables, Events, and Conditionals perfectly.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>The Grand Finale</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Use buttons to move. Avoid the alien. Collect 3 coins.</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.hud}>
          <span>Score: <span className={styles.score}>{score}</span> / {WIN_SCORE}</span>
          {gameState === 'lost' && <span style={{ color: 'var(--accent-danger)' }}>Game Over</span>}
          {gameState === 'won' && <span style={{ color: 'var(--accent-success)' }}>Winner!</span>}
        </div>

        <div className={styles.gameArea}>
          
          {/* Grid Background */}
          {Array(GRID_SIZE * GRID_SIZE).fill(0).map((_, i) => (
            <div key={i} className={styles.cell} />
          ))}

          {/* Entities */}
          <div className={styles.player} style={getPos(player.r, player.c)}>🤖</div>
          <div className={styles.enemy} style={getPos(enemy.r, enemy.c)}>👾</div>
          <div className={styles.coin} style={getPos(coin.r, coin.c)}>🪙</div>

        </div>

        {/* DPAD Controls */}
        <div className={styles.dpad}>
          <button className={`${styles.dirBtn} ${styles.up}`} onClick={() => movePlayer(-1, 0)} disabled={gameState !== 'playing'}>W</button>
          <button className={`${styles.dirBtn} ${styles.left}`} onClick={() => movePlayer(0, -1)} disabled={gameState !== 'playing'}>A</button>
          <button className={`${styles.dirBtn} ${styles.down}`} onClick={() => movePlayer(1, 0)} disabled={gameState !== 'playing'}>S</button>
          <button className={`${styles.dirBtn} ${styles.right}`} onClick={() => movePlayer(0, 1)} disabled={gameState !== 'playing'}>D</button>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        {(gameState === 'lost' || gameState === 'won') && (
          <button className={styles.btnReset} onClick={handleReset}>Play Again</button>
        )}

      </div>
    </div>
  );
}
