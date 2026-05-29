import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

const BLOCKS = [
  { id: 'b1', text: 'When Green Flag Clicked 🟢', type: 'greenFlag' },
  { id: 'b2', text: 'Move 10 Steps 🏃', type: 'move' },
  { id: 'b3', text: 'Wait 0.2 Seconds ⏱️', type: 'wait' },
  { id: 'b4', text: 'Switch to Next Costume 🎭', type: 'nextCostume' }
];

const CORRECT_ORDER = ['greenFlag', 'move', 'wait', 'nextCostume'];

export default function Activity8() {
  const { markComplete } = useProgress(config.id);

  const [toolbox, setToolbox] = useState([...BLOCKS].sort(() => Math.random() - 0.5));
  const [canvasSlots, setCanvasSlots] = useState(Array(4).fill(null));

  const [draggedBlock, setDraggedBlock] = useState(null); // { block, source, index }
  const [dragOverSlotIdx, setDragOverSlotIdx] = useState(null);

  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (block, source, index = null) => {
    setDraggedBlock({ block, source, index });
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOverSlotIdx(index);
  };

  const handleDragLeave = () => {
    setDragOverSlotIdx(null);
  };

  const handleDrop = (targetType, slotIndex = null) => {
    setDragOverSlotIdx(null);
    if (!draggedBlock) return;

    const { block, source, index } = draggedBlock;

    // Remove from source
    if (source === 'toolbox') {
      setToolbox(prev => prev.filter(b => b.id !== block.id));
    } else if (source === 'canvas') {
      setCanvasSlots(prev => {
        const updated = [...prev];
        updated[index] = null;
        return updated;
      });
    }

    // Add to target
    if (targetType === 'toolbox') {
      setToolbox(prev => [...prev, block]);
    } else if (targetType === 'canvas') {
      setCanvasSlots(prev => {
        const updated = [...prev];
        if (updated[slotIndex]) {
          setToolbox(t => [...t, updated[slotIndex]]);
        }
        updated[slotIndex] = block;
        return updated;
      });
    }

    setDraggedBlock(null);
    setFeedback(null);
  };

  const handleVerify = () => {
    if (canvasSlots.some(slot => slot === null)) {
      setFeedback({ type: 'error', msg: 'Please complete the script before running the animation!' });
      return;
    }

    const currentOrder = canvasSlots.map(s => s.type);
    const isCorrect = JSON.stringify(currentOrder) === JSON.stringify(CORRECT_ORDER);

    if (isCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! The animation runs smoothly with correct motion and timing delays.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'The timing is off! Remember: Trigger -> Action -> Delay -> Change Costume.' 
      });
    }
  };

  const handleReset = () => {
    setToolbox([...BLOCKS].sort(() => Math.random() - 0.5));
    setCanvasSlots(Array(4).fill(null));
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Animator Pro! 🎉</h2>
            <p>You created a smooth, looping motion cycle animation using custom timing scripts.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Drag and drop blocks in the correct chronological order on the script board.</p>
      </div>

      <div className={styles.workspace}>
        {/* Left: Toolbox */}
        <div 
          className={styles.toolbox}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop('toolbox')}
        >
          <div className={styles.toolboxTitle}>Animation Blocks</div>
          {toolbox.map(block => (
            <div 
              key={block.id} 
              className={`${styles.scratchBlock} ${styles[block.type]}`}
              draggable
              onDragStart={() => handleDragStart(block, 'toolbox')}
            >
              {block.text}
            </div>
          ))}
          {toolbox.length === 0 && <span style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>All blocks on canvas!</span>}
        </div>

        {/* Right: Script Canvas */}
        <div className={styles.canvas}>
          {canvasSlots.map((block, idx) => (
            <React.Fragment key={idx}>
              <div 
                className={`${styles.canvasSlot} ${dragOverSlotIdx === idx ? styles.dragOver : ''}`}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop('canvas', idx)}
              >
                {block ? (
                  <div 
                    className={`${styles.scratchBlock} ${styles[block.type]}`}
                    draggable
                    onDragStart={() => handleDragStart(block, 'canvas', idx)}
                  >
                    {block.text}
                  </div>
                ) : (
                  <span style={{ color: 'var(--text-secondary)' }}>Slot {idx + 1}</span>
                )}
              </div>
              {idx < canvasSlots.length - 1 && <span className={styles.arrow}>↓</span>}
            </React.Fragment>
          ))}
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Play Animation 🟢</button>
        </div>
      </div>
    </div>
  );
}
