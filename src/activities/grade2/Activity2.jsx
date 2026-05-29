import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';
import { GripVertical } from 'lucide-react';

const INITIAL_BLOCKS = [
  { id: 'b1', text: '🍞 Get 2 slices of bread' },
  { id: 'b2', text: '🥜 Spread peanut butter on one slice' },
  { id: 'b3', text: '🍇 Spread jelly on the other slice' },
  { id: 'b4', text: '🥪 Put the two slices together' },
  { id: 'b5', text: '🍽️ Put sandwich on a plate' }
];

export default function Activity2() {
  const { markComplete } = useProgress(config.id);
  
  const [toolbox, setToolbox] = useState([...INITIAL_BLOCKS].sort(() => Math.random() - 0.5));
  const [assembly, setAssembly] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleDragStart = (e, item, sourceIndex, sourceList) => {
    setDraggedItem({ item, sourceIndex, sourceList });
    e.dataTransfer.setData('itemId', item.id);
  };

  const handleDragOver = (e, zone) => {
    e.preventDefault();
    setDragOverZone(zone);
  };

  const handleDrop = (e, targetZone, targetIndex = null) => {
    e.preventDefault();
    setDragOverZone(null);
    if (!draggedItem) return;

    const { item, sourceIndex, sourceList } = draggedItem;

    // Remove from source list
    let newToolbox = [...toolbox];
    let newAssembly = [...assembly];

    if (sourceList === 'toolbox') {
      newToolbox.splice(sourceIndex, 1);
    } else {
      newAssembly.splice(sourceIndex, 1);
    }

    // Add to target list
    if (targetZone === 'toolbox') {
      newToolbox.push(item);
    } else {
      if (targetIndex !== null) {
        newAssembly.splice(targetIndex, 0, item);
      } else {
        newAssembly.push(item);
      }
    }

    setToolbox(newToolbox);
    setAssembly(newAssembly);
    setDraggedItem(null);
    setFeedback(null);
  };

  const checkAlgorithm = () => {
    if (assembly.length < INITIAL_BLOCKS.length) {
      setFeedback({ type: 'error', msg: 'You are missing some steps!' });
      return;
    }

    // Correct order: b1 -> (b2 or b3) -> b4 -> b5
    const order = assembly.map(b => b.id);
    
    let isCorrect = true;
    let errorMsg = '';

    if (order[0] !== 'b1') {
      isCorrect = false;
      errorMsg = "You need to get the bread first before spreading anything!";
    } else if (order.indexOf('b4') < order.indexOf('b2') || order.indexOf('b4') < order.indexOf('b3')) {
      isCorrect = false;
      errorMsg = "You put the sandwich together before spreading the PB&J!";
    } else if (order[order.length - 1] !== 'b5') {
      isCorrect = false;
      errorMsg = "Don't forget to put it on a plate at the very end.";
    }

    if (isCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Perfect Algorithm! The sandwich is made correctly.' });
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: errorMsg });
    }
  };

  const clearAssembly = () => {
    setToolbox(INITIAL_BLOCKS.sort(() => Math.random() - 0.5));
    setAssembly([]);
    setFeedback(null);
  };

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2>Make a PB&J Sandwich</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Drag blocks into the correct order to build the algorithm.</p>
      </div>

      <div className={styles.workspace}>
        
        {/* Toolbox */}
        <div 
          className={styles.toolbox}
          onDragOver={(e) => handleDragOver(e, 'toolbox')}
          onDrop={(e) => handleDrop(e, 'toolbox')}
        >
          <h3>Toolbox</h3>
          <div className={styles.blockList}>
            {toolbox.map((block, index) => (
              <div
                key={block.id}
                className={`${styles.block} ${draggedItem?.item.id === block.id ? styles.dragging : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, block, index, 'toolbox')}
              >
                <GripVertical className={styles.dragHandle} size={20} />
                {block.text}
              </div>
            ))}
            {toolbox.length === 0 && <div style={{ opacity: 0.5, textAlign: 'center', margin: 'auto' }}>All blocks used!</div>}
          </div>
        </div>

        {/* Assembly Area */}
        <div className={styles.assemblyArea}>
          <h3>Algorithm Setup</h3>
          <div 
            className={`${styles.dropZone} ${dragOverZone === 'assembly' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'assembly')}
            onDrop={(e) => handleDrop(e, 'assembly')}
          >
            {assembly.length === 0 && (
              <div style={{ opacity: 0.5, textAlign: 'center', margin: 'auto' }}>
                Drop blocks here...
              </div>
            )}
            
            {assembly.map((block, index) => (
              <div
                key={block.id}
                className={`${styles.block} ${draggedItem?.item.id === block.id ? styles.dragging : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, block, index, 'assembly')}
                onDragOver={(e) => {
                  e.stopPropagation();
                  handleDragOver(e, 'assembly');
                }}
                onDrop={(e) => {
                  e.stopPropagation();
                  handleDrop(e, 'assembly', index);
                }}
              >
                <GripVertical className={styles.dragHandle} size={20} />
                {index + 1}. {block.text}
              </div>
            ))}
          </div>
          
          <div className={styles.controls}>
            <button className={`${styles.btn} ${styles.btnClear}`} onClick={clearAssembly}>Reset</button>
            <button className={`${styles.btn} ${styles.btnRun}`} onClick={checkAlgorithm} disabled={assembly.length === 0}>
              Run Algorithm
            </button>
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
