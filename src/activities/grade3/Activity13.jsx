import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

const FOOD_ITEMS = [
  { id: 'f1', emoji: '🍎', name: 'Apple', correctLabel: 'Healthy' },
  { id: 'f2', emoji: '🍩', name: 'Donut', correctLabel: 'Junk Food' },
  { id: 'f3', emoji: '🥦', name: 'Broccoli', correctLabel: 'Healthy' },
  { id: 'f4', emoji: '🍟', name: 'Fries', correctLabel: 'Junk Food' },
  { id: 'f5', emoji: '🍌', name: 'Banana', correctLabel: 'Healthy' },
  { id: 'f6', emoji: '🍕', name: 'Pizza', correctLabel: 'Junk Food' }
];

export default function Activity13() {
  const { markComplete } = useProgress(config.id);
  
  const [labels, setLabels] = useState({}); // { itemId: labelText }
  const [draggedTag, setDraggedTag] = useState(null);
  const [dragOverItem, setDragOverItem] = useState(null);
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (e, tagValue) => {
    setDraggedTag(tagValue);
  };

  const handleDragOver = (e, itemId) => {
    e.preventDefault();
    setDragOverItem(itemId);
  };

  const handleDrop = (e, itemId) => {
    e.preventDefault();
    setDragOverItem(null);
    if (!draggedTag) return;
    
    setLabels(prev => ({
      ...prev,
      [itemId]: draggedTag
    }));
    setDraggedTag(null);
    setFeedback(null);
  };

  const handleRemoveLabel = (itemId) => {
    setLabels(prev => {
      const updated = { ...prev };
      delete updated[itemId];
      return updated;
    });
    setFeedback(null);
  };

  const handleSubmit = () => {
    // Check if all labeled
    if (Object.keys(labels).length < FOOD_ITEMS.length) {
      setFeedback({ type: 'error', msg: 'Please label all food items before submitting!' });
      return;
    }

    // Check correctness
    const isCorrect = FOOD_ITEMS.every(item => labels[item.id] === item.correctLabel);

    if (isCorrect) {
      setFeedback({ type: 'success', msg: 'Perfect! The AI model trained successfully with your labeled dataset.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2000);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'The AI model made errors during validation. Check if you labeled healthy fruits and junk sweets correctly!' 
      });
    }
  };

  const handleReset = () => {
    setLabels({});
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Supervised Learning Master! 🎉</h2>
            <p>You created a high-quality labeled dataset for the classifier.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Drag the labels to tag the items. Click labels on the items to remove them.</p>
      </div>

      <div className={workspaceStyle()}>
        <div className={styles.tagsContainer}>
          <div 
            className={`${styles.tag} ${styles.tagHealthy}`}
            draggable
            onDragStart={(e) => handleDragStart(e, 'Healthy')}
          >
            Healthy 🟢
          </div>
          <div 
            className={`${styles.tag} ${styles.tagJunk}`}
            draggable
            onDragStart={(e) => handleDragStart(e, 'Junk Food')}
          >
            Junk Food 🔴
          </div>
        </div>

        <div className={styles.datasetGrid}>
          {FOOD_ITEMS.map(item => (
            <div 
              key={item.id} 
              className={`${styles.itemCard} ${dragOverItem === item.id ? styles.dragOver : ''}`}
              onDragOver={(e) => handleDragOver(e, item.id)}
              onDragLeave={() => setDragOverItem(null)}
              onDrop={(e) => handleDrop(e, item.id)}
            >
              <span className={styles.emoji}>{item.emoji}</span>
              <span className={styles.name}>{item.name}</span>
              
              {labels[item.id] ? (
                <div 
                  className={`${styles.labelBadge} ${labels[item.id] === 'Healthy' ? styles.tagHealthy : styles.tagJunk}`}
                  onClick={() => handleRemoveLabel(item.id)}
                >
                  {labels[item.id]} ✕
                </div>
              ) : (
                <div className={`${styles.labelBadge} ${styles.emptyBadge}`}>
                  Drop tag here
                </div>
              )}
            </div>
          ))}
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleSubmit}>Submit Dataset</button>
        </div>
      </div>
    </div>
  );
}

function workspaceStyle() {
  return styles.workspace;
}
