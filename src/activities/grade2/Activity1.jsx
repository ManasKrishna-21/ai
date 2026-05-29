import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

// AAB, ABB, ABC patterns (more complex than Grade 1)
const LEVELS = [
  {
    pattern: ['🔴', '🔴', '🟦', '🔴', '🔴'],
    answer: '🟦',
    choices: ['🔴', '🟦', '⭐']
  },
  {
    pattern: ['⭐', '🔺', '🔺', '⭐', '🔺'],
    answer: '🔺',
    choices: ['⭐', '🔺', '🟦']
  },
  {
    pattern: ['🟦', '🔴', '⭐', '🟦', '🔴'],
    answer: '⭐',
    choices: ['🔴', '🟦', '⭐', '🔺']
  },
  {
    pattern: ['🔺', '🔺', '🔴', '🟦', '🔺', '🔺', '🔴'],
    answer: '🟦',
    choices: ['🔴', '🟦', '⭐', '🔺']
  }
];

export default function Activity1() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  const [placedAnswer, setPlacedAnswer] = useState(null);

  const levelData = LEVELS[currentLevel];

  const handleChoice = (choice) => {
    if (feedback?.type === 'success' || isFinished) return;
    
    setPlacedAnswer(choice);

    if (choice === levelData.answer) {
      setFeedback({ type: 'success', msg: 'Correct! You completed the pattern.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setFeedback(null);
          setPlacedAnswer(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Not quite. Look at how the pattern repeats.' });
      setTimeout(() => {
        setFeedback(null);
        setPlacedAnswer(null);
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Pattern Master! 🎉</h2>
            <p>You successfully decoded all the advanced sequences.</p>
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
          <h3>Complete the Pattern</h3>
          <p style={{ color: 'var(--text-secondary)' }}>What comes next in this sequence?</p>
        </div>

        <div className={styles.patternBox}>
          {levelData.pattern.map((item, i) => (
            <div key={i} className={styles.shape}>{item}</div>
          ))}
          {placedAnswer ? (
            <div className={styles.shape} style={{ animation: 'popIn 0.3s ease' }}>{placedAnswer}</div>
          ) : (
            <div className={styles.emptySlot}>?</div>
          )}
        </div>

        {feedback ? (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        ) : (
          <div className={styles.feedback} /> // Spacer
        )}

        <div className={styles.choices}>
          {levelData.choices.map((choice, i) => (
            <button
              key={i}
              className={styles.choiceBtn}
              onClick={() => handleChoice(choice)}
              disabled={!!placedAnswer}
            >
              {choice}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
