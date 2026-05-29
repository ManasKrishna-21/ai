import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

const LEVELS = [
  { letter: 'A', binary: '01000' }, // Simplified 5-bit for kids
  { letter: 'B', binary: '01001' },
  { letter: 'C', binary: '01010' }
];

export default function Activity16() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const levelData = LEVELS[currentLevel];
  
  // Array of 5 beads, null if empty
  const [bracelet, setBracelet] = useState([null, null, null, null, null]);
  const [draggedColor, setDraggedColor] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (e, color) => {
    setDraggedColor(color);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    setDragOverIndex(null);
    if (!draggedColor) return;
    
    const newBracelet = [...bracelet];
    newBracelet[index] = draggedColor;
    setBracelet(newBracelet);
    setDraggedColor(null);
    setFeedback(null);
  };

  const handleRemoveBead = (index) => {
    const newBracelet = [...bracelet];
    newBracelet[index] = null;
    setBracelet(newBracelet);
    setFeedback(null);
  };

  const checkBracelet = () => {
    if (bracelet.includes(null)) {
      setFeedback({ type: 'error', msg: 'Fill all the spots on the bracelet first!' });
      return;
    }

    // Convert bracelet to binary string: white = '0', black = '1'
    const userBinary = bracelet.map(c => c === 'white' ? '0' : '1').join('');

    if (userBinary === levelData.binary) {
      setFeedback({ type: 'success', msg: 'Correct! You encoded the letter in binary.' });
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setBracelet([null, null, null, null, null]);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Not quite. Check your 0s (white) and 1s (black).' });
    }
  };

  const handleReset = () => {
    setBracelet([null, null, null, null, null]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Binary Master! 🎉</h2>
            <p>You learned how computers store data as 0s and 1s.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div style={{ textAlign: 'center' }}>
          <h3>Binary Bracelets</h3>
          <p style={{ color: 'var(--text-secondary)' }}>0 = White Bead, 1 = Black Bead</p>
          <p style={{ fontWeight: 'bold' }}>Level {currentLevel + 1} of {LEVELS.length}</p>
        </div>

        <div className={styles.challengeBox}>
          <span className={styles.targetLetter}>{levelData.letter}</span>
          <span className={styles.binaryCode}>{levelData.binary}</span>
        </div>

        <div className={styles.braceletArea}>
          
          <div className={styles.thread} style={{
             background: 'linear-gradient(90deg, transparent, #9ca3af 10%, #9ca3af 90%, transparent)'
          }}>
            {bracelet.map((bead, i) => (
              <div 
                key={i}
                className={`${styles.dropZone} ${dragOverIndex === i ? styles.dragOver : ''}`}
                onDragOver={(e) => handleDragOver(e, i)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, i)}
              >
                {bead && (
                  <div 
                    className={`${styles.slottedBead} ${styles[`bead-${bead}`]}`}
                    onClick={() => handleRemoveBead(i)}
                  />
                )}
              </div>
            ))}
          </div>

          <div className={styles.inventory}>
            <div 
              className={`${styles.draggableBead} ${styles.white}`}
              draggable
              onDragStart={(e) => handleDragStart(e, 'white')}
            >
              0
            </div>
            <div 
              className={`${styles.draggableBead} ${styles.black}`}
              draggable
              onDragStart={(e) => handleDragStart(e, 'black')}
            >
              1
            </div>
          </div>
        </div>

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnCheck}`} onClick={checkBracelet}>Check Answer</button>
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
