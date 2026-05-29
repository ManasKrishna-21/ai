import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

const SCENARIOS = [
  { 
    id: 1, 
    icon: '🍎', 
    text: 'An AI that sorts fruit only learned about red apples. It threw away all the green apples!', 
    isFair: false,
    explanation: 'Unfair! The AI was biased because it lacked training data on green apples.'
  },
  { 
    id: 2, 
    icon: '📚', 
    text: 'An AI reads thousands of books to help a librarian find the right book for any student who asks.', 
    isFair: true,
    explanation: 'Fair! The AI is helping everyone equally based on a lot of information.'
  },
  { 
    id: 3, 
    icon: '🎤', 
    text: 'A voice assistant only understands people with loud voices, and ignores people who speak softly.', 
    isFair: false,
    explanation: 'Unfair! The AI should be designed to help everyone, no matter how they speak.'
  }
];

export default function Activity6() {
  const { markComplete } = useProgress(config.id);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const scenario = SCENARIOS[currentIndex];

  const handleChoice = (userChoice) => {
    if (feedback) return; // Prevent double clicking

    if (userChoice === scenario.isFair) {
      setFeedback({ 
        type: 'success', 
        msg: `Correct! ${scenario.explanation}` 
      });

      setTimeout(() => {
        if (currentIndex < SCENARIOS.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 3000);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Think again! Does this treat everyone and everything fairly?' 
      });
      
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
            <h2>🎉 Ethical AI Designer! 🎉</h2>
            <p>You know how to spot unfair bias in AI systems.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Read the story and decide if the AI is Fair or Unfair.</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.progressDots}>
          {SCENARIOS.map((s, i) => (
            <div 
              key={s.id} 
              className={`
                ${styles.dot} 
                ${i === currentIndex ? styles.active : ''} 
                ${i < currentIndex ? styles.completed : ''}
              `} 
            />
          ))}
        </div>

        <div className={styles.scenarioCard}>
          <div className={styles.scenarioIcon}>{scenario.icon}</div>
          <div className={styles.scenarioText}>{scenario.text}</div>
          
          <div className={styles.controls}>
            <button 
              className={`${styles.btn} ${styles.btnFair}`} 
              onClick={() => handleChoice(true)}
            >
              👍 Fair
            </button>
            <button 
              className={`${styles.btn} ${styles.btnUnfair}`} 
              onClick={() => handleChoice(false)}
            >
              👎 Unfair
            </button>
          </div>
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
