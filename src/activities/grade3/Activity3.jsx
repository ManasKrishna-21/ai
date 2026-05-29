import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const ALL_DATA = [
  { id: 'c1', type: 'cat', icon: '🐈' },
  { id: 'd1', type: 'dog', icon: '🐕' },
  { id: 'c2', type: 'cat', icon: '🙀' },
  { id: 'd2', type: 'dog', icon: '🐩' },
  { id: 'c3', type: 'cat', icon: '😸' },
  { id: 'd3', type: 'dog', icon: '🦮' },
  { id: 'c4', type: 'cat', icon: '🐅' }, // A big cat, but still a cat
  { id: 'd4', type: 'dog', icon: '🐶' },
];

export default function Activity3() {
  const { markComplete } = useProgress(config.id);
  
  const [queue, setQueue] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  
  const [catData, setCatData] = useState([]);
  const [dogData, setDogData] = useState([]);
  
  const [accuracy, setAccuracy] = useState(0); // 0 to 100
  const [brainState, setBrainState] = useState('idle'); // 'idle', 'smart', 'confused'
  
  const [dragOverZone, setDragOverZone] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Shuffle data on mount
    const shuffled = [...ALL_DATA].sort(() => Math.random() - 0.5);
    setActiveItem(shuffled[0]);
    setQueue(shuffled.slice(1));
  }, []);

  const handleDragStart = (e) => {
    // No specific logic needed, activeItem is already known
  };

  const handleDragOver = (e, zone) => {
    e.preventDefault();
    setDragOverZone(zone);
  };

  const handleDrop = (e, zone) => {
    e.preventDefault();
    setDragOverZone(null);
    
    if (!activeItem) return;

    // Evaluate
    if (activeItem.type === zone) {
      // Correct!
      setBrainState('smart');
      setFeedback({ type: 'success', msg: 'Good training data!' });
      
      const newAcc = Math.min(100, accuracy + (100 / ALL_DATA.length));
      setAccuracy(newAcc);

      if (zone === 'cat') setCatData(prev => [...prev, activeItem]);
      if (zone === 'dog') setDogData(prev => [...prev, activeItem]);

      // Win condition
      if (queue.length === 0) {
        setTimeout(() => {
          setIsFinished(true);
          markComplete();
        }, 1000);
      } else {
        // Next item
        setTimeout(() => {
          setActiveItem(queue[0]);
          setQueue(prev => prev.slice(1));
          setBrainState('idle');
          setFeedback(null);
        }, 800);
      }

    } else {
      // Incorrect!
      setBrainState('confused');
      setFeedback({ type: 'error', msg: 'Wait, that is not the right category! The AI is confused.' });
      
      setTimeout(() => {
        setBrainState('idle');
        setFeedback(null);
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 AI Fully Trained! 🎉</h2>
            <p>You provided perfect training data. Accuracy is 100%!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Sort the images to train the AI brain.</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.aiPanel}>
          <h4 style={{ margin: 0, color: 'var(--text-secondary)' }}>AI Brain</h4>
          
          <div className={`${styles.brain} ${styles[brainState]}`}>
            🧠
          </div>

          <div style={{ width: '100%', textAlign: 'center' }}>
            <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>Accuracy Model</div>
            <div className={styles.meterContainer}>
              <div className={styles.meterFill} style={{ width: `${accuracy}%` }} />
              <div className={styles.meterText}>{Math.round(accuracy)}%</div>
            </div>
          </div>
        </div>

        <div className={styles.dataPanel}>
          
          <div className={styles.boxesRow}>
            <div 
              className={`${styles.dataBox} ${dragOverZone === 'cat' ? styles.dragOver : ''}`}
              onDragOver={(e) => handleDragOver(e, 'cat')}
              onDragLeave={() => setDragOverZone(null)}
              onDrop={(e) => handleDrop(e, 'cat')}
            >
              <div className={styles.boxTitle}>Cat Data 🐱</div>
              <div className={styles.itemsGrid}>
                {catData.map(item => <span key={item.id} className={styles.miniItem}>{item.icon}</span>)}
              </div>
            </div>

            <div 
              className={`${styles.dataBox} ${dragOverZone === 'dog' ? styles.dragOver : ''}`}
              onDragOver={(e) => handleDragOver(e, 'dog')}
              onDragLeave={() => setDragOverZone(null)}
              onDrop={(e) => handleDrop(e, 'dog')}
            >
              <div className={styles.boxTitle}>Dog Data 🐶</div>
              <div className={styles.itemsGrid}>
                {dogData.map(item => <span key={item.id} className={styles.miniItem}>{item.icon}</span>)}
              </div>
            </div>
          </div>

          <div className={styles.conveyor}>
            <div className={styles.conveyorBelt} />
            {activeItem && (
              <div 
                className={styles.activeItem}
                draggable
                onDragStart={handleDragStart}
              >
                {activeItem.icon}
              </div>
            )}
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
