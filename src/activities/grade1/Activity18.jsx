import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity18.config.json';
import styles from './Activity18.module.css';

const BUTTONS = [
  { id: 'red', class: 'btnRed', icon: '🥁', sound: 'Boom!' },
  { id: 'blue', class: 'btnBlue', icon: '🎸', sound: 'Twang!' },
  { id: 'green', class: 'btnGreen', icon: '🎺', sound: 'Toot!' },
  { id: 'yellow', class: 'btnYellow', icon: '🎹', sound: 'Plink!' },
];

export default function Activity18() {
  const { markComplete } = useProgress(config.id);
  
  const [targetSequence, setTargetSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeBtn, setActiveBtn] = useState(null);
  const [level, setLevel] = useState(1);
  const [isFinished, setIsFinished] = useState(false);

  const startLevel = () => {
    const newSeq = [];
    for (let i = 0; i < level + 2; i++) { // Level 1 starts with 3 notes
      newSeq.push(BUTTONS[Math.floor(Math.random() * BUTTONS.length)].id);
    }
    setTargetSequence(newSeq);
    setPlayerSequence([]);
    playSequence(newSeq);
  };

  const playSequence = async (seq) => {
    setIsPlaying(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    for (let i = 0; i < seq.length; i++) {
      setActiveBtn(seq[i]);
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveBtn(null);
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    setIsPlaying(false);
  };

  const handleBtnClick = (btnId) => {
    if (isPlaying || targetSequence.length === 0) return;
    
    // Animate press
    setActiveBtn(btnId);
    setTimeout(() => setActiveBtn(null), 200);

    const newPlayerSeq = [...playerSequence, btnId];
    setPlayerSequence(newPlayerSeq);

    // Check correctness so far
    const currentIndex = newPlayerSeq.length - 1;
    if (newPlayerSeq[currentIndex] !== targetSequence[currentIndex]) {
      // Wrong!
      alert("Oops! That wasn't the right note. Try again!");
      setPlayerSequence([]);
      setTimeout(() => playSequence(targetSequence), 1000);
      return;
    }

    // Check win condition
    if (newPlayerSeq.length === targetSequence.length) {
      if (level < 3) {
        setLevel(l => l + 1);
        setPlayerSequence([]);
        setTargetSequence([]);
        setTimeout(startLevel, 1000);
      } else {
        setIsFinished(true);
        markComplete();
      }
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Maestro! 🎉</h2>
            <p>You matched all the event triggers perfectly.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div style={{ textAlign: 'center' }}>
          <h3>Listen and Repeat</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Watch the pattern, then click the buttons in the same order.</p>
        </div>

        <div className={styles.statusArea}>
          {targetSequence.length === 0 ? (
            <button className={styles.btnStart} onClick={startLevel}>
              Start Level {level}
            </button>
          ) : (
            <div className={styles.sequenceDisplay}>
              {targetSequence.map((_, i) => (
                <div key={i} className={`${styles.seqDot} ${i < playerSequence.length ? styles.filled : ''}`} />
              ))}
            </div>
          )}
        </div>

        <div className={styles.board}>
          {BUTTONS.map(btn => (
            <button
              key={btn.id}
              className={`${styles.soundBtn} ${styles[btn.class]} ${activeBtn === btn.id ? styles.active : ''}`}
              onClick={() => handleBtnClick(btn.id)}
              disabled={isPlaying}
            >
              {btn.icon}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
