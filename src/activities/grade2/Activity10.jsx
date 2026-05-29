import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

const LEVELS = [
  {
    targetA: '🍎',
    targetB: '🍌',
    operator: 'AND', // Needs both
    options: ['🍎', '🍌', '🍇', '🍉'],
    correct: ['🍎', '🍌']
  },
  {
    targetA: '⚽',
    targetB: '🏀',
    operator: 'OR', // Needs at least one
    options: ['🏈', '⚽', '⚾', '🎾'],
    correct: ['⚽'] // User must select at least one of targetA or targetB
  },
  {
    targetA: '🐶',
    targetB: '🐱',
    operator: 'AND',
    options: ['🐰', '🐶', '🐭', '🐱'],
    correct: ['🐶', '🐱']
  },
  {
    targetA: '🍔',
    targetB: '🍕',
    operator: 'OR',
    options: ['🍔', '🥗', '🍕', '🍣'],
    correct: ['🍕'] // Just needs one
  }
];

export default function Activity10() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const toggleItem = (item) => {
    if (feedback?.type === 'success' || isFinished) return;
    
    setSelectedItems(prev => {
      if (prev.includes(item)) {
        return prev.filter(i => i !== item);
      } else {
        return [...prev, item];
      }
    });
  };

  const checkAnswer = () => {
    let isCorrect = false;

    if (levelData.operator === 'AND') {
      // Must have exactly targetA and targetB
      if (selectedItems.length === 2 && 
          selectedItems.includes(levelData.targetA) && 
          selectedItems.includes(levelData.targetB)) {
        isCorrect = true;
      }
    } else if (levelData.operator === 'OR') {
      // Must have at least targetA or targetB, but not any wrong items
      const hasA = selectedItems.includes(levelData.targetA);
      const hasB = selectedItems.includes(levelData.targetB);
      
      const hasWrong = selectedItems.some(i => i !== levelData.targetA && i !== levelData.targetB);
      
      if ((hasA || hasB) && !hasWrong) {
        isCorrect = true;
      }
    }

    if (isCorrect) {
      setFeedback({ type: 'success', msg: 'Correct! Logic satisfied.' });
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setSelectedItems([]);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Logic failed. Check the AND / OR rule again!' });
      setTimeout(() => {
        setFeedback(null);
      }, 2000);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Logic Guru! 🎉</h2>
            <p>You mastered Boolean AND / OR logic.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div className={styles.levelIndicator}>
          Level {currentLevel + 1} of {LEVELS.length}
        </div>

        <div style={{ textAlign: 'center' }}>
          <h3>Logic Gates</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Select the items that satisfy the logic rule.</p>
        </div>

        <div className={styles.logicBoard}>
          <span>{levelData.targetA}</span>
          <span className={styles.operator}>{levelData.operator}</span>
          <span>{levelData.targetB}</span>
        </div>

        <div className={styles.itemGroup}>
          {levelData.options.map((item, i) => (
            <button
              key={i}
              className={`${styles.itemBtn} ${selectedItems.includes(item) ? styles.selected : ''}`}
              onClick={() => toggleItem(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className={styles.controls}>
          <button className={styles.btnSubmit} onClick={checkAnswer}>
            Check Logic
          </button>
        </div>

        {feedback ? (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        ) : (
          <div className={styles.feedback} />
        )}

      </div>
    </div>
  );
}
