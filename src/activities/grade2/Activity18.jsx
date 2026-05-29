import React, { useState, useRef } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity18.config.json';
import styles from './Activity18.module.css';

export default function Activity18() {
  const { markComplete } = useProgress(config.id);
  
  // State machine rules set by user
  const [rules, setRules] = useState({
    green: 'green',
    yellow: 'yellow',
    red: 'red'
  });
  
  const [currentLight, setCurrentLight] = useState('red');
  const [carState, setCarState] = useState('idle'); // 'idle', 'stopping', 'driving', 'crashed'
  
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const loopRef = useRef(null);

  const handleRuleChange = (fromColor, toColor) => {
    setRules(prev => ({ ...prev, [fromColor]: toColor }));
  };

  const handleReset = () => {
    if (loopRef.current) clearInterval(loopRef.current);
    setIsRunning(false);
    setCurrentLight('red');
    setCarState('idle');
    setFeedback(null);
  };

  const runSimulation = () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setFeedback(null);
    setCurrentLight('green'); // Start cycle at green
    setCarState('driving');

    let activeLight = 'green';
    let cycles = 0;
    
    loopRef.current = setInterval(() => {
      // Apply user's rule for next state
      const nextLight = rules[activeLight];
      
      // Update Light
      activeLight = nextLight;
      setCurrentLight(activeLight);

      // Evaluate Physics/Safety
      if (activeLight === 'red') {
        // Car should stop
        setCarState('stopping');
      } else if (activeLight === 'green') {
        // Car should drive
        setCarState('driving');
      } else if (activeLight === 'yellow') {
        // Car prepares to stop
        setCarState('stopping');
      }

      // Check for crash logic
      // e.g. Green directly to Red causes a crash
      if (activeLight === 'red' && rules['green'] === 'red') {
        // Did they skip yellow?
        clearInterval(loopRef.current);
        setCarState('crashed');
        setFeedback({ type: 'error', msg: 'Crash! You went straight from Green to Red. Use Yellow to slow down.' });
        setIsRunning(false);
        return;
      }
      
      // Check for stuck logic
      if (activeLight === rules[activeLight]) {
         clearInterval(loopRef.current);
         setFeedback({ type: 'error', msg: 'The light is stuck! It needs to change colors.' });
         setIsRunning(false);
         return;
      }

      cycles++;
      
      // Win condition: successful cycle of Green -> Yellow -> Red -> Green
      if (cycles > 3) {
        clearInterval(loopRef.current);
        
        if (rules['green'] === 'yellow' && rules['yellow'] === 'red' && rules['red'] === 'green') {
          setFeedback({ type: 'success', msg: '🎉 Perfect! The traffic flowed safely.' });
          setIsFinished(true);
          markComplete();
        } else {
          setFeedback({ type: 'error', msg: 'The sequence was not quite right. Try Green -> Yellow -> Red -> Green.' });
        }
        setIsRunning(false);
      }

    }, 1500);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 State Machine Pro! 🎉</h2>
            <p>You programmed the logic for the traffic light sequence.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>Traffic Light Logic</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Set the rules so the light changes safely.</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.codePanel}>
          <h4 style={{ margin: 0, textAlign: 'center', color: 'var(--text-secondary)' }}>State Transitions</h4>
          
          {['green', 'yellow', 'red'].map(color => (
            <div key={color} className={styles.logicBlock}>
              <div className={styles.ifPart}>
                IF currently <div className={`${styles.colorDot} ${styles[color]}`} />
              </div>
              
              <div style={{ fontFamily: 'Outfit', fontWeight: 'bold' }}>THEN next is</div>
              
              <select 
                className={styles.thenSelect}
                value={rules[color]}
                onChange={(e) => handleRuleChange(color, e.target.value)}
                disabled={isRunning}
              >
                <option value="green">Green</option>
                <option value="yellow">Yellow</option>
                <option value="red">Red</option>
              </select>
            </div>
          ))}

          <div className={styles.controls}>
            <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Reset</button>
            <button className={`${styles.btn} ${styles.btnRun}`} onClick={runSimulation} disabled={isRunning}>
              Test Sequence
            </button>
          </div>
        </div>

        <div className={styles.simulationPanel}>
          
          <div className={styles.trafficLight}>
            <div className={`${styles.light} ${styles.red} ${currentLight === 'red' ? styles.on : ''}`} />
            <div className={`${styles.light} ${styles.yellow} ${currentLight === 'yellow' ? styles.on : ''}`} />
            <div className={`${styles.light} ${styles.green} ${currentLight === 'green' ? styles.on : ''}`} />
          </div>

          <div className={styles.road}>
            <div className={`${styles.car} ${styles[carState]}`}>
              🚗
              {carState === 'crashed' && <span style={{ position: 'absolute', top: -20, right: -20 }}>💥</span>}
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedback} ${styles[feedback.type]}`}>
              {feedback.msg}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
