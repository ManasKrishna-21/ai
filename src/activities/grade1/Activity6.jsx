import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

const LOOPS = [
  { id: 'l1', text: 'Repeat until teeth are clean' },
  { id: 'l2', text: 'Repeat until you reach school' },
  { id: 'l3', text: 'Repeat until bowl is empty' },
  { id: 'l4', text: 'Repeat until hands are dry' }
];

const ACTIVITIES = [
  { id: 'a1', icon: '🪥', title: 'Brushing Teeth', correctLoopId: 'l1' },
  { id: 'a2', icon: '🚶', title: 'Walking to School', correctLoopId: 'l2' },
  { id: 'a3', icon: '🥣', title: 'Eating Soup', correctLoopId: 'l3' },
  { id: 'a4', icon: '👏', title: 'Drying Hands', correctLoopId: 'l4' }
];

export default function Activity6() {
  const { markComplete } = useProgress(config.id);
  
  const [matches, setMatches] = useState({}); // { activityId: loopId }
  const [draggedLoop, setDraggedLoop] = useState(null);
  const [dragOverTarget, setDragOverTarget] = useState(null);
  const [errorTarget, setErrorTarget] = useState(null);

  const handleDragStart = (e, loopId) => {
    setDraggedLoop(loopId);
    e.dataTransfer.setData('loopId', loopId);
  };

  const handleDragOver = (e, activityId) => {
    e.preventDefault();
    setDragOverTarget(activityId);
  };

  const handleDragLeave = () => {
    setDragOverTarget(null);
  };

  const handleDrop = (e, activityId) => {
    e.preventDefault();
    setDragOverTarget(null);
    const loopId = e.dataTransfer.getData('loopId');
    
    const activity = ACTIVITIES.find(a => a.id === activityId);
    
    if (activity.correctLoopId === loopId) {
      // Correct match
      setMatches(prev => ({ ...prev, [activityId]: loopId }));
      setErrorTarget(null);
    } else {
      // Wrong match
      setErrorTarget(activityId);
      setTimeout(() => setErrorTarget(null), 1000);
    }
    setDraggedLoop(null);
  };

  useEffect(() => {
    if (Object.keys(matches).length === ACTIVITIES.length) {
      markComplete();
    }
  }, [matches, markComplete]);

  const isComplete = Object.keys(matches).length === ACTIVITIES.length;

  return (
    <div className={styles.container}>
      {isComplete ? (
        <div style={{ textAlign: 'center', animation: 'bounce 0.5s ease' }}>
          <h2>🎉 Loop Master! 🎉</h2>
          <p>You matched all the everyday loops correctly!</p>
        </div>
      ) : (
        <div className={styles.workspace}>
          
          <div className={styles.loopsContainer}>
            {LOOPS.map(loop => {
              const isMatched = Object.values(matches).includes(loop.id);
              return (
                <div
                  key={loop.id}
                  className={`${styles.draggableLoop} ${isMatched ? styles.matched : ''}`}
                  draggable={!isMatched}
                  onDragStart={(e) => !isMatched && handleDragStart(e, loop.id)}
                >
                  🔄 {loop.text}
                </div>
              );
            })}
          </div>

          <div className={styles.targetsContainer}>
            {ACTIVITIES.map(activity => {
              const matchedLoopId = matches[activity.id];
              const matchedLoop = LOOPS.find(l => l.id === matchedLoopId);
              const isDragOver = dragOverTarget === activity.id;
              const isError = errorTarget === activity.id;

              return (
                <div key={activity.id} className={styles.targetCard}>
                  <div className={styles.targetIcon}>{activity.icon}</div>
                  <div className={styles.targetTitle}>{activity.title}</div>
                  <div 
                    className={`${styles.dropZone} ${isDragOver ? styles.dragOver : ''} ${matchedLoop ? styles.filled : ''} ${isError ? styles.error : ''}`}
                    onDragOver={(e) => handleDragOver(e, activity.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, activity.id)}
                  >
                    {matchedLoop ? `✔️ ${matchedLoop.text}` : 'Drop loop here'}
                  </div>
                </div>
              );
            })}
          </div>
          
        </div>
      )}
    </div>
  );
}
