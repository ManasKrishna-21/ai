import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

const LEVELS = [
  { targetCount: 3, action: 'eat', icon: '🍎', character: '🐛' },
  { targetCount: 5, action: 'jump', icon: '☁️', character: '🐸' },
  { targetCount: 4, action: 'eat', icon: '🍪', character: '👾' },
];

export default function Activity14() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [loopCount, setLoopCount] = useState(1);
  const [selectedAction, setSelectedAction] = useState('eat');
  
  const [isRunning, setIsRunning] = useState(false);
  const [currentIteration, setCurrentIteration] = useState(0);
  const [collected, setCollected] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleRun = async () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setFeedback(null);
    setCollected(0);
    setCurrentIteration(0);

    let collectedCount = 0;

    for (let i = 1; i <= loopCount; i++) {
      setCurrentIteration(i);
      
      // Animate character
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // If the action matches what the level requires, we collect an item
      if (selectedAction === levelData.action && collectedCount < levelData.targetCount) {
        collectedCount++;
        setCollected(collectedCount);
      }
      
      await new Promise(resolve => setTimeout(resolve, 400));
    }

    setCurrentIteration(0);
    setIsRunning(false);

    // Evaluate
    if (collectedCount === levelData.targetCount && loopCount === levelData.targetCount) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! You looped the exact right number of times.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setLoopCount(1);
          setCollected(0);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else if (loopCount < levelData.targetCount) {
      setFeedback({ type: 'error', msg: 'Not enough loops! We need to collect all the items.' });
    } else if (loopCount > levelData.targetCount) {
      setFeedback({ type: 'error', msg: 'Too many loops! You kept going after they were all gone.' });
    } else if (selectedAction !== levelData.action) {
      setFeedback({ type: 'error', msg: `Wrong action! The character needs to ${levelData.action}.` });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div style={{ textAlign: 'center', animation: 'slideUp 0.5s ease' }}>
            <h2 style={{ color: 'var(--accent-success)' }}>🎉 Loop Champion! 🎉</h2>
            <p>You perfectly programmed the repeating actions.</p>
          </div>
        ) : (
          <>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ margin: 0 }}>Level {currentLevel + 1}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Help the {levelData.character} {levelData.action} all {levelData.targetCount} {levelData.icon}!
              </p>
            </div>

            <div className={styles.stage}>
              {isRunning && currentIteration > 0 && (
                <div className={styles.executionOverlay}>
                  Loop: {currentIteration} / {loopCount}
                </div>
              )}

              <div className={styles.targetArea}>
                {Array(levelData.targetCount).fill(0).map((_, i) => (
                  <div key={i} className={`${styles.targetItem} ${i < collected ? styles.collected : ''}`}>
                    {levelData.icon}
                  </div>
                ))}
              </div>

              <div className={styles.characterArea}>
                <div className={`${styles.character} ${isRunning && currentIteration > 0 ? styles[selectedAction] : ''}`}>
                  {levelData.character}
                </div>
              </div>
            </div>

            {feedback && (
              <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                {feedback.msg}
              </div>
            )}

            <div className={styles.loopControls}>
              <div className={styles.loopBlock}>
                <span>Repeat</span>
                <div className={styles.counter}>
                  <button 
                    className={styles.counterBtn} 
                    onClick={() => setLoopCount(prev => Math.max(1, prev - 1))}
                    disabled={isRunning}
                  >-</button>
                  <div className={styles.counterValue}>{loopCount}</div>
                  <button 
                    className={styles.counterBtn} 
                    onClick={() => setLoopCount(prev => Math.min(10, prev + 1))}
                    disabled={isRunning}
                  >+</button>
                </div>
                <span>times : </span>
                
                <select 
                  className={styles.actionSelect}
                  value={selectedAction}
                  onChange={(e) => setSelectedAction(e.target.value)}
                  disabled={isRunning}
                >
                  <option value="eat">Eat</option>
                  <option value="jump">Jump</option>
                  <option value="spin">Spin</option>
                </select>
              </div>

              <button 
                className={styles.btnRun} 
                onClick={handleRun}
                disabled={isRunning}
              >
                <Play size={20} /> Run Loop
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
