import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

const ITEMS = [
  { id: 'watch_smart', icon: '⌚', name: 'Smart Watch', isSmart: true },
  { id: 'watch_trad', icon: '⏱️', name: 'Stopwatch', isSmart: false },
  { id: 'speaker_smart', icon: '🔊', name: 'Voice Assistant', isSmart: true },
  { id: 'speaker_trad', icon: '📻', name: 'Radio', isSmart: false },
  { id: 'thermo_smart', icon: '🌡️', name: 'Learning Thermostat', isSmart: true },
  { id: 'thermo_trad', icon: '🌡️', name: 'Basic Thermometer', isSmart: false },
];

export default function Activity2() {
  const { markComplete } = useProgress(config.id);
  
  const [unassigned, setUnassigned] = useState([...ITEMS].sort(() => Math.random() - 0.5));
  const [smartZone, setSmartZone] = useState([]);
  const [tradZone, setTradZone] = useState([]);
  
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (e, item, source) => {
    setDraggedItem({ item, source });
  };

  const handleDragOver = (e, zone) => {
    e.preventDefault();
    setDragOverZone(zone);
  };

  const handleDrop = (e, targetZone) => {
    e.preventDefault();
    setDragOverZone(null);
    
    if (!draggedItem) return;

    const { item, source } = draggedItem;

    // Evaluate correct drop
    const isCorrect = (targetZone === 'smart' && item.isSmart) || (targetZone === 'trad' && !item.isSmart);

    if (isCorrect) {
      if (source === 'unassigned') setUnassigned(prev => prev.filter(i => i.id !== item.id));
      if (source === 'smart') setSmartZone(prev => prev.filter(i => i.id !== item.id));
      if (source === 'trad') setTradZone(prev => prev.filter(i => i.id !== item.id));

      if (targetZone === 'smart') setSmartZone(prev => [...prev, item]);
      if (targetZone === 'trad') setTradZone(prev => [...prev, item]);

      setFeedback(null);

      // Check win condition
      if (unassigned.length === 1 && source === 'unassigned') {
        setIsFinished(true);
        markComplete();
      }
    } else {
      // Wrong drop
      const zoneName = targetZone === 'smart' ? 'Smart (AI)' : 'Not Smart (Traditional)';
      setFeedback(`Oops! The ${item.name} doesn't belong in the ${zoneName} box.`);
    }

    setDraggedItem(null);
  };

  const resetActivity = () => {
    setUnassigned([...ITEMS].sort(() => Math.random() - 0.5));
    setSmartZone([]);
    setTradZone([]);
    setIsFinished(false);
    setFeedback(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>{config.title}</h2>
        <div className={styles.instructions}>
          Drag each device into the correct box. Think about if it learns or connects to the internet!
        </div>
      </div>

      <div className={styles.gameBoard}>
        
        {/* Traditional Zone */}
        <div 
          className={`${styles.dropZone} ${dragOverZone === 'trad' ? styles.dragOver : ''}`}
          onDragOver={(e) => handleDragOver(e, 'trad')}
          onDragLeave={() => setDragOverZone(null)}
          onDrop={(e) => handleDrop(e, 'trad')}
        >
          <div className={`${styles.zoneTitle} ${styles.traditionalTitle}`}>Not Smart (Traditional)</div>
          <div className={styles.placedItems}>
            {tradZone.map(item => (
              <div key={item.id} className={styles.draggableItem} style={{ cursor: 'default' }}>
                <span className={styles.itemEmoji}>{item.icon}</span>
                <span className={styles.itemName}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Zone */}
        <div 
          className={`${styles.dropZone} ${dragOverZone === 'smart' ? styles.dragOver : ''}`}
          onDragOver={(e) => handleDragOver(e, 'smart')}
          onDragLeave={() => setDragOverZone(null)}
          onDrop={(e) => handleDrop(e, 'smart')}
        >
          <div className={`${styles.zoneTitle} ${styles.smartTitle}`}>Smart (AI)</div>
          <div className={styles.placedItems}>
            {smartZone.map(item => (
              <div key={item.id} className={styles.draggableItem} style={{ cursor: 'default' }}>
                <span className={styles.itemEmoji}>{item.icon}</span>
                <span className={styles.itemName}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {unassigned.length > 0 && (
        <div className={styles.itemsContainer}>
          {unassigned.map(item => (
            <div 
              key={item.id}
              className={`${styles.draggableItem} ${draggedItem?.item.id === item.id ? styles.dragging : ''}`}
              draggable
              onDragStart={(e) => handleDragStart(e, item, 'unassigned')}
            >
              <span className={styles.itemEmoji}>{item.icon}</span>
              <span className={styles.itemName}>{item.name}</span>
            </div>
          ))}
        </div>
      )}

      {feedback && (
        <div className={styles.feedback} style={{ backgroundColor: '#fdeded', color: '#e74c3c' }}>
          {feedback}
        </div>
      )}

      {isFinished && (
        <div className={styles.feedback}>
          🎉 Amazing job! You sorted all the devices correctly!
          <br/>
          <button className={styles.btnReset} onClick={resetActivity}>Play Again</button>
        </div>
      )}

    </div>
  );
}
