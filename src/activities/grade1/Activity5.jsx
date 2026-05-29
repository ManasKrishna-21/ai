import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const LEVELS = [
  {
    sequence: ['🍎', '🍌', '🍎', '🍌'],
    answer: '🍎',
    choices: ['🍎', '🍌', '🍇']
  },
  {
    sequence: ['🐱', '🐶', '🐭', '🐱', '🐶'],
    answer: '🐭',
    choices: ['🐱', '🐶', '🐭', '🐰']
  },
  {
    sequence: ['❤️', '💙', '💚', '❤️', '💙'],
    answer: '💚',
    choices: ['❤️', '💙', '💚', '💛']
  },
  {
    sequence: ['☀️', '🌙', '⭐', '☀️', '🌙'],
    answer: '⭐',
    choices: ['☀️', '🌙', '⭐', '☁️']
  },
  {
    sequence: ['🚗', '🚌', '🚂', '⛵', '🚗', '🚌', '🚂'],
    answer: '⛵',
    choices: ['🚗', '🚌', '🚂', '⛵', '✈️']
  }
];

export default function Activity5() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [feedback, setFeedback] = useState(null); // { type: 'correct' | 'wrong', msg: string }
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleChoice = (choice) => {
    if (feedback?.type === 'correct') return; // Prevent clicking while animating success
    
    if (choice === levelData.answer) {
      setFeedback({ type: 'correct', msg: 'Correct! That continues the pattern.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'wrong', msg: 'Not quite. Look closely at the pattern again!' });
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.completion}>
          <h2>🎉 Amazing Pattern Detective! 🎉</h2>
          <p>You found all the missing pieces and completed every level!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div className={styles.levelIndicator}>
        Level {currentLevel + 1} of {LEVELS.length}
      </div>

      <div className={styles.gameArea}>
        
        {/* Sequence Display */}
        <div className={styles.sequenceContainer}>
          {levelData.sequence.map((item, index) => (
            <div key={`seq-${index}`} className={styles.shape}>
              {item}
            </div>
          ))}
          <div className={styles.questionMark}>?</div>
        </div>

        {/* Feedback Message */}
        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}
        {!feedback && <div style={{ height: '3rem' }}></div>} {/* Spacer */}

        {/* Choices */}
        <div className={styles.choicesContainer}>
          <div className={styles.choicesTitle}>What comes next?</div>
          <div className={styles.choices}>
            {levelData.choices.map((choice, index) => (
              <button 
                key={`choice-${index}`} 
                className={styles.choiceBtn}
                onClick={() => handleChoice(choice)}
              >
                <div className={styles.shape}>{choice}</div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
