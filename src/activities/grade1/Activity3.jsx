import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const MOVES = {
  rock: { id: 'rock', icon: '🪨', name: 'Rock', beats: 'scissors' },
  paper: { id: 'paper', icon: '📄', name: 'Paper', beats: 'rock' },
  scissors: { id: 'scissors', icon: '✂️', name: 'Scissors', beats: 'paper' }
};

const MOVE_KEYS = Object.keys(MOVES);

export default function Activity3() {
  const { markComplete } = useProgress(config.id);
  
  const [playerScore, setPlayerScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  
  const [playerMove, setPlayerMove] = useState(null);
  const [compMove, setCompMove] = useState(null);
  const [result, setResult] = useState(null); // 'win', 'lose', 'tie'
  const [isPlaying, setIsPlaying] = useState(false);

  const playRound = (moveId) => {
    if (isPlaying) return;
    setIsPlaying(true);
    
    // Reset previous
    setPlayerMove(null);
    setCompMove(null);
    setResult(null);

    // Simulate thinking time
    setTimeout(() => {
      const pMove = MOVES[moveId];
      const cMoveId = MOVE_KEYS[Math.floor(Math.random() * MOVE_KEYS.length)];
      const cMove = MOVES[cMoveId];
      
      setPlayerMove(pMove);
      setCompMove(cMove);
      
      let roundResult = 'tie';
      if (pMove.beats === cMove.id) {
        roundResult = 'win';
        setPlayerScore(prev => prev + 1);
      } else if (cMove.beats === pMove.id) {
        roundResult = 'lose';
        setCompScore(prev => prev + 1);
      }
      
      setResult(roundResult);
      setIsPlaying(false);
    }, 600); // 600ms delay for suspense
  };

  useEffect(() => {
    if (playerScore >= 5) {
      markComplete();
    }
  }, [playerScore, markComplete]);

  const getRuleText = () => {
    if (!result) return null;
    if (result === 'tie') return "IF you both pick the same, THEN it's a tie!";
    
    if (result === 'win') {
      return `IF ${playerMove.name} vs ${compMove.name}, THEN ${playerMove.name} wins!`;
    } else {
      return `IF ${playerMove.name} vs ${compMove.name}, THEN ${compMove.name} wins!`;
    }
  };

  return (
    <div className={styles.container}>
      
      {/* Scoreboard */}
      <div className={styles.scoreboard}>
        <div className={styles.score}>
          <span className={styles.scoreLabel}>You</span>
          <span className={`${styles.scoreValue} ${styles.playerScore}`}>{playerScore}</span>
        </div>
        <div className={styles.score}>
          <span className={styles.scoreLabel}>Computer</span>
          <span className={`${styles.scoreValue} ${styles.computerScore}`}>{compScore}</span>
        </div>
      </div>

      {/* Arena */}
      <div className={styles.arena}>
        <div className={styles.fighter}>
          <span className={styles.fighterName}>You</span>
          <div className={`${styles.moveDisplay} ${result === 'win' ? styles.winner : ''} ${result === 'lose' ? styles.loser : ''}`}>
            {playerMove ? playerMove.icon : '❓'}
          </div>
        </div>
        
        <div className={styles.vs}>VS</div>

        <div className={styles.fighter}>
          <span className={styles.fighterName}>Robot</span>
          <div className={`${styles.moveDisplay} ${result === 'lose' ? styles.winner : ''} ${result === 'win' ? styles.loser : ''}`}>
            {compMove ? compMove.icon : '🤖'}
          </div>
        </div>
      </div>

      {/* Rule / Result Display */}
      {result && (
        <div className={styles.ruleCard}>
          <h4 className={styles.ruleText}>{getRuleText()}</h4>
          <p className={styles.ruleDesc}>
            {result === 'win' ? 'Great job! You beat the computer.' : 
             result === 'lose' ? 'The computer won this round.' : 
             'It is a tie! Try again.'}
          </p>
        </div>
      )}

      {/* Controls */}
      <div className={styles.controls}>
        <p className={styles.instruction}>Choose your move:</p>
        <div className={styles.buttons}>
          {Object.values(MOVES).map(move => (
            <button
              key={move.id}
              className={styles.moveBtn}
              onClick={() => playRound(move.id)}
              disabled={isPlaying}
              title={move.name}
            >
              {move.icon}
            </button>
          ))}
        </div>
      </div>

      {playerScore >= 5 && (
        <div style={{ marginTop: '2rem', textAlign: 'center', animation: 'slideUp 0.5s ease' }}>
          <h2>🎉 You reached 5 wins! You beat the Robot! 🎉</h2>
          <p>You've successfully learned about IF-THEN conditions.</p>
        </div>
      )}

    </div>
  );
}
