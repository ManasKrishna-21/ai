import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity19.config.json';
import styles from './Activity19.module.css';

const LEVELS = [
  { emoji: '🍎', value: 2, text: "🍎 + 🍎 = 4" },
  { emoji: '🐶', value: 3, text: "🐶 + 🐶 = 6" },
  { emoji: '⭐', value: 5, text: "⭐ + ⭐ = 10" },
  { emoji: '🍕', value: 1, text: "🍕 + 🍕 = 2" },
  { emoji: '🚀', value: 4, text: "🚀 + 🚀 = 8" }
];

export default function Activity19() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleKeyPress = (num) => {
    if (feedback?.type === 'success' || isFinished) return;
    
    setAnswer(num);

    if (num === levelData.value) {
      setFeedback({ type: 'success', msg: 'Correct! You found the variable\'s value.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setAnswer(null);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Not quite. Try a different number!' });
      setTimeout(() => {
        setAnswer(null);
        setFeedback(null);
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Variable Master! 🎉</h2>
            <p>You solved all the emoji equations!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div style={{ textAlign: 'center', width: '100%' }}>
          <div style={{ color: 'var(--text-secondary)', fontWeight: 'bold', marginBottom: '1rem' }}>
            Level {currentLevel + 1} of {LEVELS.length}
          </div>
          
          <div className={styles.equationArea}>
            <span className={styles.emoji}>{levelData.emoji}</span>
            <span className={styles.operator}>+</span>
            <span className={styles.emoji}>{levelData.emoji}</span>
            <span className={styles.operator}>=</span>
            <span className={styles.result}>{levelData.value * 2}</span>
          </div>
        </div>

        <div className={styles.questionArea}>
          <span className={styles.emoji}>{levelData.emoji}</span>
          <span className={styles.operator}>=</span>
          <div className={`${styles.answerBox} ${answer !== null ? styles.filled : ''}`}>
            {answer !== null ? answer : '?'}
          </div>
        </div>

        {feedback ? (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        ) : (
          <div style={{ height: '50px' }} /> // Spacer
        )}

        <div className={styles.keypad}>
          {[1, 2, 3, 4, 5, 6].map(num => (
            <button 
              key={num} 
              className={styles.keypadBtn}
              onClick={() => handleKeyPress(num)}
            >
              {num}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
