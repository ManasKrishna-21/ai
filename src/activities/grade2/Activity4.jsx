import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const TARGET_PATTERN = ['🌲', '⛰️', '🌲', '⛰️', '🌲', '⛰️']; // 3 times Tree, Mountain

const ITEMS = [
  { id: 'tree', icon: '🌲', label: 'Tree' },
  { id: 'mountain', icon: '⛰️', label: 'Mountain' },
  { id: 'house', icon: '🏠', label: 'House' }
];

export default function Activity4() {
  const { markComplete } = useProgress(config.id);
  
  const [loopCount, setLoopCount] = useState(1);
  const [loopBody, setLoopBody] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  
  const [drawnLandscape, setDrawnLandscape] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.setData('itemId', item.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    if (draggedItem && loopBody.length < 3) {
      setLoopBody([...loopBody, draggedItem.icon]);
    }
    setDraggedItem(null);
  };

  const handleRemoveFromLoop = (index) => {
    if (isRunning) return;
    const newBody = [...loopBody];
    newBody.splice(index, 1);
    setLoopBody(newBody);
    setDrawnLandscape([]);
    setFeedback(null);
  };

  const handleClear = () => {
    if (isRunning) return;
    setLoopCount(1);
    setLoopBody([]);
    setDrawnLandscape([]);
    setFeedback(null);
  };

  const runLoop = async () => {
    if (isRunning || loopBody.length === 0) return;
    
    setIsRunning(true);
    setDrawnLandscape([]);
    setFeedback(null);

    let currentDraw = [];
    
    for (let i = 0; i < loopCount; i++) {
      for (let j = 0; j < loopBody.length; j++) {
        currentDraw.push(loopBody[j]);
        setDrawnLandscape([...currentDraw]);
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    }

    setIsRunning(false);

    // Evaluate
    if (JSON.stringify(currentDraw) === JSON.stringify(TARGET_PATTERN)) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! You used a loop to draw the landscape.' });
      setIsFinished(true);
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: 'Not quite! Check your loop count and the items inside.' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Loop Master! 🎉</h2>
            <p>You learned how to make computers repeat actions automatically.</p>
            <div className={styles.targetRow} style={{ marginTop: '2rem' }}>
              {TARGET_PATTERN.map((item, i) => (
                <div key={i} className={styles.item}>{item}</div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div style={{ textAlign: 'center' }}>
              <h3>Looping Landscapes</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Use the Repeat block to draw the target landscape exactly.</p>
            </div>

            <div className={styles.landscapeArea}>
              <div className={styles.targetRow}>
                {TARGET_PATTERN.map((item, i) => (
                  <div key={`t-${i}`} className={styles.item}>{item}</div>
                ))}
              </div>
              
              <div className={styles.drawRow}>
                {drawnLandscape.map((item, i) => (
                  <div key={`d-${i}`} className={styles.item}>{item}</div>
                ))}
                {drawnLandscape.length === 0 && <span style={{ opacity: 0.5 }}>Your drawing will appear here</span>}
              </div>
            </div>

            <div className={styles.editorArea}>
              
              <div className={styles.palette}>
                <h4 style={{ margin: 0, color: 'var(--text-secondary)' }}>Items</h4>
                {ITEMS.map(item => (
                  <div
                    key={item.id}
                    className={`${styles.dragItem} ${draggedItem?.id === item.id ? styles.dragging : ''}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item)}
                  >
                    {item.icon}
                  </div>
                ))}
              </div>

              <div className={styles.codeArea}>
                <h4 style={{ margin: 0, color: 'var(--text-secondary)' }}>Program</h4>
                
                <div className={styles.loopBlock}>
                  <div className={styles.loopHeader}>
                    <span>Repeat</span>
                    <select 
                      className={styles.counterSelect}
                      value={loopCount}
                      onChange={(e) => setLoopCount(Number(e.target.value))}
                      disabled={isRunning}
                    >
                      {[1, 2, 3, 4, 5].map(n => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                    <span>Times:</span>
                  </div>
                  
                  <div 
                    className={`${styles.loopBody} ${dragOver ? styles.dragOver : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    {loopBody.length === 0 && <span style={{ opacity: 0.5 }}>Drop items here</span>}
                    {loopBody.map((item, i) => (
                      <div key={i} className={styles.slottedItem} onClick={() => handleRemoveFromLoop(i)} title="Click to remove">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {feedback && (
                  <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                    {feedback.msg}
                  </div>
                )}

                <div className={styles.controls}>
                  <button className={`${styles.btn} ${styles.btnClear}`} onClick={handleClear} disabled={isRunning}>Clear</button>
                  <button className={`${styles.btn} ${styles.btnRun}`} onClick={runLoop} disabled={isRunning || loopBody.length === 0}>
                    Run Loop
                  </button>
                </div>

              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}
