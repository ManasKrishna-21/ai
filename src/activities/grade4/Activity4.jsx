import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const FLOW_NODES = [
  { id: 'start', text: 'Start (Wake Up)', type: 'StartEnd', shapeClass: 'shapeStartEnd' },
  { id: 'brush', text: 'Brush Teeth 🪥', type: 'Process', shapeClass: 'shapeProcess' },
  { id: 'hungry', text: 'Hungry? 🍳', type: 'Decision', shapeClass: 'shapeDecision' },
  { id: 'breakfast', text: 'Eat Breakfast 🥞', type: 'Process', shapeClass: 'shapeProcess' },
  { id: 'end', text: 'End (Go to School)', type: 'StartEnd', shapeClass: 'shapeStartEnd' }
];

const CORRECT_ORDER = ['start', 'brush', 'hungry', 'breakfast', 'end'];

export default function Activity4() {
  const { markComplete } = useProgress(config.id);

  const [toolbox, setToolbox] = useState([...FLOW_NODES].sort(() => Math.random() - 0.5));
  const [canvasSlots, setCanvasSlots] = useState(Array(5).fill(null)); // Array of nodes matching positions 1 to 5
  
  const [draggedNode, setDraggedNode] = useState(null); // { node, source, index }
  const [dragOverSlotIdx, setDragOverSlotIdx] = useState(null);
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (node, source, index = null) => {
    setDraggedNode({ node, source, index });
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
    if (!draggedNode) return;

    const { node, source, index } = draggedNode;

    // Remove from source
    if (source === 'toolbox') {
      setToolbox(prev => prev.filter(n => n.id !== node.id));
    } else if (source === 'canvas') {
      setCanvasSlots(prev => {
        const updated = [...prev];
        updated[index] = null;
        return updated;
      });
    }

    // Add to target
    if (targetType === 'toolbox') {
      setToolbox(prev => [...prev, node]);
    } else if (targetType === 'canvas') {
      setCanvasSlots(prev => {
        const updated = [...prev];
        // If there was already a node in this slot, return it to the toolbox
        if (updated[slotIndex]) {
          setToolbox(t => [...t, updated[slotIndex]]);
        }
        updated[slotIndex] = node;
        return updated;
      });
    }

    setDraggedNode(null);
    setFeedback(null);
  };

  const handleVerify = () => {
    // Check if any slot is empty
    if (canvasSlots.some(slot => slot === null)) {
      setFeedback({ type: 'error', msg: 'Please complete the flowchart by filling all slots!' });
      return;
    }

    const currentOrder = canvasSlots.map(s => s.id);
    const isCorrect = JSON.stringify(currentOrder) === JSON.stringify(CORRECT_ORDER);

    if (isCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Perfect Flowchart! The routine is logical and flows correctly.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2000);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Wait, the logic is broken. A sequence should flow correctly from Start to End!' 
      });
    }
  };

  const handleReset = () => {
    setToolbox([...FLOW_NODES].sort(() => Math.random() - 0.5));
    setCanvasSlots(Array(5).fill(null));
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Flowchart Architect! 🎉</h2>
            <p>You created a complete routine flowchart representing logical program execution.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Drag the flowchart shape blocks in the correct logical sequence.</p>
      </div>

      <div className={styles.workspace}>
        {/* Left: Toolbox */}
        <div 
          className={styles.toolbox}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop('toolbox')}
        >
          <div className={styles.toolboxTitle}>Flowchart Blocks</div>
          {toolbox.map(node => (
            <div 
              key={node.id} 
              className={`${styles.flowchartNode} ${styles[node.shapeClass]}`}
              draggable
              onDragStart={() => handleDragStart(node, 'toolbox')}
            >
              {node.text}
            </div>
          ))}
          {toolbox.length === 0 && <span style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>All blocks on canvas!</span>}
        </div>

        {/* Right: Flowchart Canvas */}
        <div className={styles.canvas}>
          {canvasSlots.map((node, idx) => (
            <React.Fragment key={idx}>
              <div 
                className={`${styles.canvasSlot} ${dragOverSlotIdx === idx ? styles.dragOver : ''}`}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop('canvas', idx)}
              >
                {node ? (
                  <div 
                    className={`${styles.flowchartNode} ${styles[node.shapeClass]}`}
                    draggable
                    onDragStart={() => handleDragStart(node, 'canvas', idx)}
                  >
                    {node.text}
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
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Verify Flowchart</button>
        </div>
      </div>
    </div>
  );
}
