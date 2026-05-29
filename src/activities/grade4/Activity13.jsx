import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

const STREAM_ITEMS = [
  { id: 0, color: 'blue' },
  { id: 1, color: 'red' },
  { id: 2, color: 'yellow' },
  { id: 3, color: 'red' }, // Match Start: 3
  { id: 4, color: 'red' }, // 4
  { id: 5, color: 'blue' }, // 5 (Matches: red -> red -> blue)
  { id: 6, color: 'yellow' },
  { id: 7, color: 'blue' }
];

export default function Activity13() {
  const { markComplete } = useProgress(config.id);

  const [selectedIds, setSelectedIds] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelectCircle = (id) => {
    setFeedback(null);
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(i => i !== id);
      } else {
        if (prev.length >= 3) {
          // Keep only last 2 and add new one
          return [...prev.slice(1), id];
        }
        return [...prev, id];
      }
    });
  };

  const handleVerify = () => {
    if (selectedIds.length < 3) {
      setFeedback({ type: 'error', msg: 'Please select exactly 3 consecutive circles!' });
      return;
    }

    // Sort to verify consecutiveness
    const sorted = [...selectedIds].sort((a, b) => a - b);
    const isConsecutive = 
      sorted[1] === sorted[0] + 1 && 
      sorted[2] === sorted[1] + 1;

    if (!isConsecutive) {
      setFeedback({ type: 'error', msg: 'The selected circles must be adjacent (next to each other)!' });
      return;
    }

    // Verify pattern colors match: Red -> Red -> Blue
    const colors = sorted.map(id => STREAM_ITEMS.find(item => item.id === id).color);
    const matchesPattern = 
      colors[0] === 'red' && 
      colors[1] === 'red' && 
      colors[2] === 'blue';

    if (matchesPattern) {
      setFeedback({ type: 'success', msg: '🎉 Pattern Detected! The camera triggered successfully.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Incorrect pattern! Find the exact combination: Red, Red, then Blue.' 
      });
    }
  };

  const handleReset = () => {
    setSelectedIds([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Sequence Detected! 🎉</h2>
            <p>You modeled a real-time pattern matching parser successfully.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Find and click the 3 consecutive circles in the stream that match the target sequence.</p>
      </div>

      <div className={styles.workspace}>
        {/* Target Indicator */}
        <div className={styles.targetCard}>
          <div className={styles.targetTitle}>Target Trigger Sequence:</div>
          <div className={styles.targetSequence}>
            <div className={`${styles.circle} ${styles.red}`} />
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>➔</span>
            <div className={`${styles.circle} ${styles.red}`} />
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>➔</span>
            <div className={`${styles.circle} ${styles.blue}`} />
          </div>
        </div>

        {/* Input Stream */}
        <div className={styles.streamCard}>
          <div>Input Stream:</div>
          <div className={styles.streamRow}>
            {STREAM_ITEMS.map(item => (
              <div
                key={item.id}
                className={`${styles.circle} ${styles[item.color]} ${selectedIds.includes(item.id) ? styles.selected : ''}`}
                onClick={() => handleSelectCircle(item.id)}
              />
            ))}
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleVerify}>Check Pattern</button>
        </div>
      </div>
    </div>
  );
}
