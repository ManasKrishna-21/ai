import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

const LEVELS = [
  { 
    sequence: ['🔴', '🔵', '🔴', '🔵', '🔴'], 
    options: ['🔴', '🔵', '🟡'],
    answer: '🔵'
  },
  { 
    sequence: ['⭐', '🌙', '🌙', '⭐', '🌙'], 
    options: ['⭐', '🌙', '☀️'],
    answer: '🌙'
  },
  { 
    sequence: ['🍎', '🍌', '🍇', '🍎', '🍌'], 
    options: ['🍎', '🍌', '🍇'],
    answer: '🍇'
  }
];

export default function Activity7() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  const [userAnswer, setUserAnswer] = useState(null);

  const levelData = LEVELS[currentLevel];

  const handleOptionClick = (option) => {
    if (feedback) return; // prevent double clicks

    setUserAnswer(option);

    if (option === levelData.answer) {
      setFeedback({ type: 'success', msg: 'Correct! You found the pattern.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setUserAnswer(null);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else {
      setFeedback({ type: 'error', msg: 'Not quite. Look at the items right before the question mark.' });
      
      setTimeout(() => {
        setUserAnswer(null);
        setFeedback(null);
      }, 2000);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Pattern Master! 🎉</h2>
            <p>You can predict what an AI will generate next.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Find the pattern and guess what the AI will generate next.</p>
        <p style={{ fontWeight: 'bold' }}>Level {currentLevel + 1} of {LEVELS.length}</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.patternDisplay}>
          {levelData.sequence.map((item, index) => (
            <div key={index} className={styles.sequenceItem} style={{ animationDelay: `${index * 0.1}s` }}>
              {item}
            </div>
          ))}
          {userAnswer ? (
            <div className={styles.sequenceItem}>{userAnswer}</div>
          ) : (
            <div className={styles.questionMark}>?</div>
          )}
        </div>

        <div className={styles.optionsArea}>
          {levelData.options.map((option, index) => (
            <button 
              key={index} 
              className={styles.optionBtn}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </button>
          ))}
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
