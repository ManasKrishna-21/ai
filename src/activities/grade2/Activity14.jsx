import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

const ACTIONS = [
  { id: 'up', label: 'Move Up', icon: '⬆️' },
  { id: 'down', label: 'Move Down', icon: '⬇️' },
  { id: 'left', label: 'Move Left', icon: '⬅️' },
  { id: 'right', label: 'Move Right', icon: '➡️' }
];

const KEYS = [
  { id: 'up', label: 'W' },
  { id: 'down', label: 'S' },
  { id: 'left', label: 'A' },
  { id: 'right', label: 'D' }
];

export default function Activity14() {
  const { markComplete } = useProgress(config.id);
  
  // Scramble keys for display
  const [displayKeys, setDisplayKeys] = useState([]);
  
  const [selectedAction, setSelectedAction] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]); // Array of action ids
  
  const [feedback, setFeedback] = useState(null);
  const [errorPair, setErrorPair] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Initial scramble
    setDisplayKeys([...KEYS].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    if (selectedAction && selectedKey) {
      if (selectedAction.id === selectedKey.id) {
        // Match!
        setMatchedPairs(prev => [...prev, selectedAction.id]);
        setFeedback({ type: 'success', msg: 'Match!' });
        setSelectedAction(null);
        setSelectedKey(null);
        
        if (matchedPairs.length + 1 === ACTIONS.length) {
          setTimeout(() => {
            setIsFinished(true);
            markComplete();
          }, 1000);
        }
      } else {
        // No match
        setFeedback({ type: 'error', msg: 'Try again!' });
        setErrorPair({ action: selectedAction.id, key: selectedKey.id });
        
        setTimeout(() => {
          setSelectedAction(null);
          setSelectedKey(null);
          setErrorPair(null);
          setFeedback(null);
        }, 1000);
      }
    }
  }, [selectedAction, selectedKey, matchedPairs.length, markComplete]);

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Input Master! 🎉</h2>
            <p>You learned how physical keys trigger digital events.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div style={{ textAlign: 'center' }}>
          <h3>Keyboard Shortcuts</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Match the Action to the correct WASD Key.</p>
        </div>

        <div className={styles.matchingArea}>
          
          <div className={styles.column}>
            <div className={styles.columnTitle}>Action (Event)</div>
            {ACTIONS.map(action => (
              <div
                key={action.id}
                className={`
                  ${styles.actionCard} 
                  ${selectedAction?.id === action.id ? styles.selected : ''}
                  ${matchedPairs.includes(action.id) ? styles.matched : ''}
                  ${errorPair?.action === action.id ? styles.error : ''}
                `}
                onClick={() => {
                  if (!matchedPairs.includes(action.id) && !errorPair) {
                    setSelectedAction(action);
                    setFeedback(null);
                  }
                }}
              >
                <span className={styles.icon}>{action.icon}</span>
                {action.label}
              </div>
            ))}
          </div>

          <div className={styles.column}>
            <div className={styles.columnTitle}>Keyboard Key</div>
            {displayKeys.map(key => (
              <div
                key={key.id}
                className={`
                  ${styles.keyCard} 
                  ${selectedKey?.id === key.id ? styles.selected : ''}
                  ${matchedPairs.includes(key.id) ? styles.matched : ''}
                  ${errorPair?.key === key.id ? styles.error : ''}
                `}
                onClick={() => {
                  if (!matchedPairs.includes(key.id) && !errorPair) {
                    setSelectedKey(key);
                    setFeedback(null);
                  }
                }}
              >
                {key.label}
              </div>
            ))}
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
