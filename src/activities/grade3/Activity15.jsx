import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

const SHAPE_ITEMS = [
  { id: 's1', emoji: '🔴', shape: 'circle', color: 'red' },
  { id: 's2', emoji: '🟦', shape: 'square', color: 'blue' },
  { id: 's3', emoji: '🔵', shape: 'circle', color: 'blue' },
  { id: 's4', emoji: '🟥', shape: 'square', color: 'red' },
  { id: 's5', emoji: '🔺', shape: 'triangle', color: 'red' },
  { id: 's6', emoji: '🔷', shape: 'diamond', color: 'blue' }
];

export default function Activity15() {
  const { markComplete } = useProgress(config.id);

  const [pool, setPool] = useState([...SHAPE_ITEMS]);
  const [clusterA, setClusterA] = useState([]);
  const [clusterB, setClusterB] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverBox, setDragOverBox] = useState(null); // 'A', 'B', 'pool'
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (item, source) => {
    setDraggedItem({ item, source });
  };

  const handleDragOver = (e, boxId) => {
    e.preventDefault();
    setDragOverBox(boxId);
  };

  const handleDrop = (boxId) => {
    setDragOverBox(null);
    if (!draggedItem) return;

    const { item, source } = draggedItem;

    // Remove from source
    if (source === 'pool') setPool(prev => prev.filter(i => i.id !== item.id));
    if (source === 'A') setClusterA(prev => prev.filter(i => i.id !== item.id));
    if (source === 'B') setClusterB(prev => prev.filter(i => i.id !== item.id));

    // Add to target
    if (boxId === 'pool') setPool(prev => [...prev, item]);
    if (boxId === 'A') setClusterA(prev => [...prev, item]);
    if (boxId === 'B') setClusterB(prev => [...prev, item]);

    setDraggedItem(null);
    setFeedback(null);
  };

  const handleSubmit = () => {
    if (pool.length > 0) {
      setFeedback({ type: 'error', msg: 'Please group all shapes in the clusters before running the AI!' });
      return;
    }

    // Check if grouping is valid:
    // Case 1: Group by color (all Red in one, all Blue in the other)
    const isColorGrouped = 
      (clusterA.every(i => i.color === 'red') && clusterB.every(i => i.color === 'blue')) ||
      (clusterA.every(i => i.color === 'blue') && clusterB.every(i => i.color === 'red'));

    // Case 2: Group by shape (all circles/round vs all straight shapes: triangle/diamond/square, or circles vs others, etc. Let's make it simpler: Circles vs Non-circles)
    const clusterACircles = clusterA.every(i => i.shape === 'circle');
    const clusterBNoCircles = clusterB.every(i => i.shape !== 'circle');
    const clusterBCircles = clusterB.every(i => i.shape === 'circle');
    const clusterANoCircles = clusterA.every(i => i.shape !== 'circle');
    const isShapeGrouped = (clusterACircles && clusterBNoCircles) || (clusterBCircles && clusterANoCircles);

    if (isColorGrouped || isShapeGrouped) {
      setFeedback({ 
        type: 'success', 
        msg: `🎉 Success! The AI found the pattern: grouped by ${isColorGrouped ? 'Color' : 'Shape'}!` 
      });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Cluster validation failed! The items are mixed up. Try grouping them strictly by color or shape.' 
      });
    }
  };

  const handleReset = () => {
    setPool([...SHAPE_ITEMS]);
    setClusterA([]);
    setClusterB([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Clustering Complete! 🎉</h2>
            <p>You taught the Unsupervised Learning algorithm how to separate clusters based on features.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Drag all shapes into Cluster A and Cluster B based on color or shape similarity.</p>
      </div>

      <div className={styles.workspace}>
        {/* Pool of unsorted shapes */}
        <div 
          className={styles.pool}
          onDragOver={(e) => handleDragOver(e, 'pool')}
          onDrop={() => handleDrop('pool')}
        >
          {pool.map(item => (
            <div 
              key={item.id} 
              className={styles.shapeItem}
              draggable
              onDragStart={() => handleDragStart(item, 'pool')}
            >
              {item.emoji}
            </div>
          ))}
          {pool.length === 0 && <span style={{ color: 'var(--text-secondary)' }}>All shapes clustered!</span>}
        </div>

        {/* Clusters */}
        <div className={styles.clusters}>
          {/* Cluster A */}
          <div 
            className={`${styles.clusterBox} ${dragOverBox === 'A' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'A')}
            onDrop={() => handleDrop('A')}
          >
            <div className={styles.clusterTitle}>Cluster A</div>
            <div className={styles.clusterItems}>
              {clusterA.map(item => (
                <div 
                  key={item.id} 
                  className={styles.shapeItem}
                  draggable
                  onDragStart={() => handleDragStart(item, 'A')}
                >
                  {item.emoji}
                </div>
              ))}
            </div>
          </div>

          {/* Cluster B */}
          <div 
            className={`${styles.clusterBox} ${dragOverBox === 'B' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'B')}
            onDrop={() => handleDrop('B')}
          >
            <div className={styles.clusterTitle}>Cluster B</div>
            <div className={styles.clusterItems}>
              {clusterB.map(item => (
                <div 
                  key={item.id} 
                  className={styles.shapeItem}
                  draggable
                  onDragStart={() => handleDragStart(item, 'B')}
                >
                  {item.emoji}
                </div>
              ))}
            </div>
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleSubmit}>Run Clustering AI</button>
        </div>
      </div>
    </div>
  );
}
