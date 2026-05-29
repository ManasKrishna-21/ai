import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

const ALL_DATA = [
  { id: 'd1', label: '"Hello"', type: 'text' },
  { id: 'd2', label: '42', type: 'number' },
  { id: 'd3', label: 'True', type: 'logic' },
  { id: 'd4', label: '"Apple"', type: 'text' },
  { id: 'd5', label: '100', type: 'number' },
  { id: 'd6', label: 'False', type: 'logic' },
  { id: 'd7', label: '7', type: 'number' },
  { id: 'd8', label: '"Robot"', type: 'text' },
  { id: 'd9', label: 'True', type: 'logic' }
];

export default function Activity7() {
  const { markComplete } = useProgress(config.id);
  
  const [unassigned, setUnassigned] = useState([...ALL_DATA].sort(() => Math.random() - 0.5));
  const [boxes, setBoxes] = useState({
    number: [],
    text: [],
    logic: []
  });
  
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverBox, setDragOverBox] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleDragStart = (e, item, source) => {
    setDraggedItem({ item, source });
    e.dataTransfer.setData('itemId', item.id);
  };

  const handleDragOver = (e, boxType) => {
    e.preventDefault();
    setDragOverBox(boxType);
  };

  const handleDrop = (e, boxType) => {
    e.preventDefault();
    setDragOverBox(null);
    
    if (!draggedItem) return;

    const { item, source } = draggedItem;

    if (item.type === boxType) {
      // Correct!
      setFeedback({ type: 'success', msg: `Correct! ${item.label} is a ${boxType}.` });
      
      const newBoxes = { ...boxes };
      newBoxes[boxType] = [...newBoxes[boxType], item];
      setBoxes(newBoxes);

      if (source === 'unassigned') {
        setUnassigned(unassigned.filter(d => d.id !== item.id));
      }

      // Check win condition
      if (unassigned.length === 1 && source === 'unassigned') {
        setTimeout(() => {
          markComplete();
        }, 1000);
      }
    } else {
      // Wrong!
      setFeedback({ type: 'error', msg: `Oops! ${item.label} is not a ${boxType}.` });
    }

    setDraggedItem(null);
  };

  if (unassigned.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Data Type Expert! 🎉</h2>
            <p>You perfectly sorted numbers, text, and logic variables.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div style={{ textAlign: 'center' }}>
          <h3>Variable Sorting</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Drag the data blocks into the correct variable boxes.</p>
        </div>

        <div className={styles.unassignedArea}>
          <div className={styles.unassignedTitle}>Unassigned Data</div>
          <div className={styles.unassignedGrid}>
            {unassigned.map(item => (
              <div
                key={item.id}
                className={`${styles.dataCard} ${draggedItem?.item.id === item.id ? styles.dragging : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, item, 'unassigned')}
              >
                {item.label}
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

        <div className={styles.boxesContainer}>
          
          {['number', 'text', 'logic'].map(boxType => (
            <div
              key={boxType}
              className={`${styles.variableBox} ${dragOverBox === boxType ? styles.dragOver : ''}`}
              onDragOver={(e) => handleDragOver(e, boxType)}
              onDragLeave={() => setDragOverBox(null)}
              onDrop={(e) => handleDrop(e, boxType)}
            >
              <div className={styles.boxTitle}>
                {boxType.charAt(0).toUpperCase() + boxType.slice(1)} Box
              </div>
              <div className={styles.dataList}>
                {boxes[boxType].map(item => (
                  <div key={item.id} className={styles.dataCard} style={{ cursor: 'default' }}>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
