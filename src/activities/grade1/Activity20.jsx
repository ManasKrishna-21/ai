import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity20.config.json';
import styles from './Activity20.module.css';

const PET_STATES = [
  { id: 'hungry', requirement: 'feed', thought: '🍗' },
  { id: 'dirty', requirement: 'wash', thought: '🛁' },
  { id: 'bored', requirement: 'play', thought: '🎾' },
  { id: 'tired', requirement: 'sleep', thought: '🛌' }
];

const ACTIONS = [
  { id: 'feed', label: 'Feed', icon: '🍗' },
  { id: 'wash', label: 'Wash', icon: '🛁' },
  { id: 'play', label: 'Play', icon: '🎾' },
  { id: 'sleep', label: 'Sleep', icon: '🛌' }
];

export default function Activity20() {
  const { markComplete } = useProgress(config.id);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [roundsCompleted, setRoundsCompleted] = useState(0);
  const [currentState, setCurrentState] = useState(null);
  const [petEmotion, setPetEmotion] = useState('idle'); // 'idle', 'happy', 'sad'
  const [isFinished, setIsFinished] = useState(false);

  const startGame = () => {
    setIsPlaying(true);
    setRoundsCompleted(0);
    setPetEmotion('idle');
    pickNewState();
  };

  const pickNewState = () => {
    const randomState = PET_STATES[Math.floor(Math.random() * PET_STATES.length)];
    setCurrentState(randomState);
    setPetEmotion('idle');
  };

  const handleAction = (actionId) => {
    if (!isPlaying || !currentState) return;

    if (actionId === currentState.requirement) {
      // Correct action
      setPetEmotion('happy');
      setCurrentState(null); // Clear thought bubble
      
      setTimeout(() => {
        const newRounds = roundsCompleted + 1;
        setRoundsCompleted(newRounds);
        
        if (newRounds >= 5) {
          setIsFinished(true);
          markComplete();
        } else {
          pickNewState();
        }
      }, 1500);

    } else {
      // Wrong action
      setPetEmotion('sad');
      setTimeout(() => {
        setPetEmotion('idle');
      }, 1000);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Best Pet Owner! 🎉</h2>
            <p>You perfectly used conditionals (IF/THEN) to take care of your virtual pet.</p>
            <div className={styles.petArea} style={{ marginTop: '2rem' }}>
              <span className={`${styles.pet} ${styles.happy}`}>🐶</span>
            </div>
          </div>
        ) : !isPlaying ? (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <h2 style={{ marginBottom: '2rem' }}>Adopt a Virtual Pet</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
              Watch what your pet needs and click the right button to take care of it!
            </p>
            <button className={styles.btnStart} onClick={startGame}>
              Start Playing
            </button>
          </div>
        ) : (
          <>
            <div className={styles.dashboard}>
              <div className={styles.scoreInfo}>Happy Meter: {roundsCompleted}/5</div>
              <div className={styles.scoreInfo} style={{ color: 'var(--text-secondary)' }}>
                Rule: IF {currentState?.id || 'happy'} THEN {currentState?.requirement || 'nothing'}
              </div>
            </div>

            <div className={styles.petArea}>
              <span className={`${styles.pet} ${styles[petEmotion]}`}>
                {petEmotion === 'sad' ? '😿' : petEmotion === 'happy' ? '🐶' : '🐶'}
              </span>
              
              {currentState && petEmotion !== 'happy' && (
                <div className={styles.thoughtBubble}>
                  {currentState.thought}
                </div>
              )}
            </div>

            <div className={styles.actions}>
              {ACTIONS.map(action => (
                <button
                  key={action.id}
                  className={styles.actionBtn}
                  onClick={() => handleAction(action.id)}
                  disabled={!currentState || petEmotion === 'happy'}
                >
                  <span className={styles.actionIcon}>{action.icon}</span>
                  {action.label}
                </button>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
