import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

const CARDS = [16, 8, 4, 2, 1];
const TARGETS = [5, 9, 14, 21, 31]; // 5 levels

export default function Activity8() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [flippedStates, setFlippedStates] = useState([false, false, false, false, false]); // All face down (0) initially
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const targetNumber = TARGETS[currentLevel];
  
  // Calculate current sum
  const currentSum = flippedStates.reduce((sum, isFlipped, index) => {
    return sum + (isFlipped ? CARDS[index] : 0);
  }, 0);

  const toggleCard = (index) => {
    if (isLevelComplete || isFinished) return;
    
    const newStates = [...flippedStates];
    newStates[index] = !newStates[index];
    setFlippedStates(newStates);
  };

  useEffect(() => {
    if (currentSum === targetNumber && !isLevelComplete) {
      setIsLevelComplete(true);
      
      setTimeout(() => {
        if (currentLevel < TARGETS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setFlippedStates([false, false, false, false, false]);
          setIsLevelComplete(false);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000); // Wait 2s to show success before moving on
    }
  }, [currentSum, targetNumber, currentLevel, isLevelComplete, markComplete]);

  const renderDots = (count) => {
    const dots = [];
    for (let i = 0; i < count; i++) {
      dots.push(<div key={i} className={styles.dot}></div>);
    }
    return dots;
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.feedback}>
          <h2>🎉 Binary Boss! 🎉</h2>
          <p>You've learned how computers count using only 1s and 0s.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      {/* Dashboard */}
      <div className={styles.dashboard}>
        <div className={styles.targetBox}>
          <span className={styles.label}>Target Number</span>
          <span className={styles.number}>{targetNumber}</span>
        </div>
        
        <div className={styles.currentBox}>
          <span className={styles.label}>Your Total</span>
          <span className={`${styles.number} ${currentSum === targetNumber ? styles.match : ''}`}>
            {currentSum}
          </span>
        </div>
      </div>

      {/* Cards Area */}
      <div className={styles.cardsContainer}>
        {CARDS.map((value, index) => (
          <div key={value} className={styles.cardWrapper}>
            <div 
              className={`${styles.card} ${flippedStates[index] ? styles.flipped : ''}`}
              onClick={() => toggleCard(index)}
            >
              <div className={styles.cardInner}>
                
                {/* Face Up (1) - Shows Dots */}
                <div className={styles.cardFront}>
                  <div className={`${styles.dotsGrid} ${styles[`dots-${value}`]}`}>
                    {renderDots(value)}
                  </div>
                </div>

                {/* Face Down (0) - Blank */}
                <div className={styles.cardBack}>
                  {/* Blank */}
                </div>

              </div>
            </div>
            
            {/* Binary 1 or 0 label below card */}
            <div className={styles.binaryLabel}>
              {flippedStates[index] ? '1' : '0'}
            </div>
            
          </div>
        ))}
      </div>
      
      {isLevelComplete && !isFinished && (
        <div style={{ color: 'var(--accent-success)', fontWeight: 'bold', fontSize: '1.2rem', marginTop: '1rem', animation: 'pulseMatch 0.5s ease' }}>
          Correct! Next target coming up...
        </div>
      )}

    </div>
  );
}
