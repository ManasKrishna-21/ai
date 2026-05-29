import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

const ALIENS = [
  { id: 0, color: 'green', icon: '👽' },
  { id: 1, color: 'red', icon: '👾' },
  { id: 2, color: 'green', icon: '👽' },
  { id: 3, color: 'red', icon: '👾' },
  { id: 4, color: 'green', icon: '👽' }
];

export default function Activity13() {
  const { markComplete } = useProgress(config.id);
  
  const [loopCount, setLoopCount] = useState(5);
  const [ifColor, setIfColor] = useState('green');
  const [thenAction, setThenAction] = useState('shoot');
  
  const [activeAlien, setActiveAlien] = useState(null);
  const [destroyedAliens, setDestroyedAliens] = useState([]);
  const [baseState, setBaseState] = useState('idle'); // 'idle', 'firing', 'shielded'
  
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleReset = () => {
    if (isRunning) return;
    setActiveAlien(null);
    setDestroyedAliens([]);
    setBaseState('idle');
    setFeedback(null);
  };

  const runProgram = async () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setFeedback(null);
    setDestroyedAliens([]);
    setBaseState('idle');

    let currentDestroyed = [];
    
    for (let i = 0; i < loopCount; i++) {
      if (i >= ALIENS.length) break; // Don't run off array
      
      const targetAlien = ALIENS[i];
      setActiveAlien(i);
      
      await new Promise(resolve => setTimeout(resolve, 800));

      // Check condition
      if (targetAlien.color === ifColor) {
        if (thenAction === 'shoot') {
          setBaseState('firing');
          currentDestroyed.push(i);
          setDestroyedAliens([...currentDestroyed]);
        } else if (thenAction === 'shield') {
          setBaseState('shielded');
        }
      }

      await new Promise(resolve => setTimeout(resolve, 600));
      setBaseState('idle');
    }

    setActiveAlien(null);
    setIsRunning(false);

    // Evaluate
    // Correct logic: Shoot the green aliens (id 0, 2, 4)
    if (loopCount === 5 && ifColor === 'green' && thenAction === 'shoot') {
      setFeedback({ type: 'success', msg: '🎉 Base defended! You successfully nested an IF inside a Loop.' });
      setIsFinished(true);
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: 'The base took damage. Make sure you only shoot the Green aliens and repeat 5 times!' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Logic Commander! 🎉</h2>
            <p>You used Nested Logic to protect the base.</p>
          </div>
        ) : (
          <>
            <div className={styles.codePanel}>
              
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ margin: 0 }}>Nested Logic</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Put the IF rules inside the Loop.</p>
              </div>
              
              <div className={styles.loopBlock}>
                <div className={styles.loopHeader}>
                  Repeat 
                  <input 
                    type="number" 
                    min="1" max="10" 
                    value={loopCount} 
                    onChange={(e) => setLoopCount(parseInt(e.target.value) || 1)}
                    className={styles.loopInput}
                    disabled={isRunning}
                  /> 
                  times:
                </div>
                
                <div className={styles.ifBlock}>
                  <div className={styles.ifHeader}>
                    IF alien is 
                    <select 
                      className={styles.ifSelect} 
                      value={ifColor}
                      onChange={(e) => setIfColor(e.target.value)}
                      disabled={isRunning}
                    >
                      <option value="green">Green 👽</option>
                      <option value="red">Red 👾</option>
                    </select>
                  </div>
                  
                  <div className={styles.thenRow}>
                    THEN 
                    <select 
                      className={styles.ifSelect}
                      value={thenAction}
                      onChange={(e) => setThenAction(e.target.value)}
                      disabled={isRunning}
                    >
                      <option value="shoot">Shoot 💥</option>
                      <option value="shield">Shield 🛡️</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className={styles.controls}>
                <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Reset</button>
                <button className={`${styles.btn} ${styles.btnRun}`} onClick={runProgram} disabled={isRunning}>
                  Run Code
                </button>
              </div>

            </div>

            <div className={styles.gamePanel}>
              <div className={styles.gameScreen}>
                
                <div className={styles.alienRow}>
                  {ALIENS.map((alien, i) => (
                    <div 
                      key={alien.id} 
                      className={`${styles.alien} ${activeAlien === i ? styles.active : ''} ${destroyedAliens.includes(i) ? styles.destroyed : ''}`}
                    >
                      {alien.icon}
                    </div>
                  ))}
                </div>

                <div className={`${styles.base} ${styles[baseState]}`}>
                  🏢
                  {baseState === 'firing' && <div style={{ position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', fontSize: '2rem' }}>💥</div>}
                  {baseState === 'shielded' && <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', fontSize: '5rem', opacity: 0.5 }}>🛡️</div>}
                </div>

              </div>

              {feedback && (
                <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                  {feedback.msg}
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
