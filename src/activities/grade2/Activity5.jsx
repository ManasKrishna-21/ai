import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const LEVELS = [
  { id: 'rain', icon: '🌧️', text: 'it is raining', correctItem: '☂️' },
  { id: 'sun', icon: '☀️', text: 'it is sunny', correctItem: '🕶️' },
  { id: 'snow', icon: '❄️', text: 'it is snowing', correctItem: '🧣' },
  { id: 'dark', icon: '🌙', text: 'it is dark', correctItem: '🔦' }
];

const ITEMS = [
  { id: 'umbrella', icon: '☂️' },
  { id: 'sunglasses', icon: '🕶️' },
  { id: 'scarf', icon: '🧣' },
  { id: 'flashlight', icon: '🔦' },
  { id: 'shorts', icon: '🩳' } // Extra distractor
];

export default function Activity5() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [placedItem, setPlacedItem] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle', 'success', 'error'
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleDragStart = (e, item) => {
    if (status === 'success') return;
    setDraggedItem(item);
    e.dataTransfer.setData('itemId', item.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (status !== 'success') setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    if (draggedItem) {
      setPlacedItem(draggedItem.icon);
      
      if (draggedItem.icon === levelData.correctItem) {
        setStatus('success');
        setTimeout(() => {
          if (currentLevel < LEVELS.length - 1) {
            setCurrentLevel(prev => prev + 1);
            setPlacedItem(null);
            setStatus('idle');
          } else {
            setIsFinished(true);
            markComplete();
          }
        }, 1500);
      } else {
        setStatus('error');
        setTimeout(() => {
          setPlacedItem(null);
          setStatus('idle');
        }, 1000);
      }
    }
    setDraggedItem(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Conditional Logic Expert! 🎉</h2>
            <p>You perfectly matched the conditions to their actions.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>IF / THEN Logic</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Drag the correct item to finish the conditional statement.</p>
        <p style={{ fontWeight: 'bold' }}>Level {currentLevel + 1} of {LEVELS.length}</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.logicStatement}>
          <span className={styles.keyword}>IF</span>
          <div className={styles.conditionBox}>
            <span className={styles.conditionIcon}>{levelData.icon}</span>
            <span className={styles.conditionText}>{levelData.text}</span>
          </div>
          <span className={styles.keyword}>THEN</span>
          
          <div 
            className={`
              ${styles.dropZone} 
              ${dragOver ? styles.dragOver : ''} 
              ${status === 'success' ? styles.filled : ''}
              ${status === 'error' ? styles.error : ''}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {placedItem ? (
              <span style={{ fontSize: '4rem' }}>{placedItem}</span>
            ) : (
              <span style={{ color: 'var(--text-secondary)', opacity: 0.5 }}>Drop Item</span>
            )}
          </div>
        </div>

        <div className={styles.inventoryArea}>
          <div className={styles.inventoryTitle}>Inventory</div>
          <div className={styles.itemsList}>
            {ITEMS.map(item => (
              <div
                key={item.id}
                className={`${styles.itemBtn} ${draggedItem?.id === item.id ? styles.dragging : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
              >
                {item.icon}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
