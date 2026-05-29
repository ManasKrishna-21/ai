import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

// A story about growing a plant
const STORY_PANELS = [
  { id: 'p1', icon: '🌱', order: 2 }, // Sprout
  { id: 'p2', icon: '🌻', order: 4 }, // Flower
  { id: 'p3', icon: '🪴', order: 1 }, // Seed in pot
  { id: 'p4', icon: '🌿', order: 3 }, // Tall plant
];

export default function Activity13() {
  const { markComplete } = useProgress(config.id);
  
  const [availablePanels, setAvailablePanels] = useState([...STORY_PANELS].sort(() => Math.random() - 0.5));
  const [slots, setSlots] = useState(Array(STORY_PANELS.length).fill(null));
  
  const [draggedPanel, setDraggedPanel] = useState(null);
  const [dragOverSlot, setDragOverSlot] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleDragStart = (e, panel, fromSlotIndex = null) => {
    setDraggedPanel({ panel, fromSlotIndex });
    e.dataTransfer.setData('panelId', panel.id);
  };

  const handleDragOver = (e, slotIndex) => {
    e.preventDefault();
    setDragOverSlot(slotIndex);
  };

  const handleDragLeave = () => {
    setDragOverSlot(null);
  };

  const handleDrop = (e, toSlotIndex) => {
    e.preventDefault();
    setDragOverSlot(null);
    setFeedback(null);
    
    if (!draggedPanel) return;

    const { panel, fromSlotIndex } = draggedPanel;
    const newSlots = [...slots];
    const newAvailable = [...availablePanels];
    
    // If target slot is occupied, swap them
    const existingInTarget = newSlots[toSlotIndex];

    if (fromSlotIndex !== null) {
      // Dragging from slot to slot
      newSlots[toSlotIndex] = panel;
      newSlots[fromSlotIndex] = existingInTarget;
    } else {
      // Dragging from available to slot
      newSlots[toSlotIndex] = panel;
      
      // Remove from available
      const avIndex = newAvailable.findIndex(p => p.id === panel.id);
      newAvailable.splice(avIndex, 1);
      
      // If there was something in the slot, put it back in available
      if (existingInTarget) {
        newAvailable.push(existingInTarget);
      }
    }

    setSlots(newSlots);
    setAvailablePanels(newAvailable);
    setDraggedPanel(null);
  };

  const checkStory = () => {
    // Check if all slots are filled
    if (slots.includes(null)) {
      setFeedback({ type: 'error', msg: 'Please fill all the boxes first!' });
      return;
    }

    // Check if order is correct (1, 2, 3, 4)
    let isCorrect = true;
    for (let i = 0; i < slots.length; i++) {
      if (slots[i].order !== i + 1) {
        isCorrect = false;
        break;
      }
    }

    if (isCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! Seed -> Sprout -> Plant -> Flower!' });
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: 'Not quite right. Think about what happens first, next, and last.' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {/* Available Panels Area */}
        <div>
          <h4 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Story Pictures (Drag these)
          </h4>
          <div className={styles.panelsContainer}>
            {availablePanels.map(panel => (
              <div
                key={panel.id}
                className={`${styles.panel} ${draggedPanel?.panel.id === panel.id ? styles.dragging : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, panel)}
              >
                {panel.icon}
              </div>
            ))}
            {availablePanels.length === 0 && <span style={{opacity: 0.5, margin: 'auto'}}>All placed! Check your story.</span>}
          </div>
        </div>

        {/* Sequence Track */}
        <div>
          <h4 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Story Timeline (Drop here in order)
          </h4>
          <div className={styles.sequenceTrack}>
            {slots.map((panel, index) => {
              const isDragOver = dragOverSlot === index;
              return (
                <div
                  key={`slot-${index}`}
                  className={`${styles.slot} ${isDragOver ? styles.dragOver : ''} ${panel ? styles.filled : ''}`}
                  data-index={index + 1}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, index)}
                >
                  {panel && (
                    <div
                      className={styles.panel}
                      draggable
                      onDragStart={(e) => handleDragStart(e, panel, index)}
                      style={{ width: '100%', height: '100%', border: 'none', boxShadow: 'none' }}
                    >
                      {panel.icon}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button 
            className={`${styles.btn} ${styles.btnCheck}`} 
            onClick={checkStory}
            disabled={slots.includes(null)}
          >
            Check Story
          </button>
        </div>

      </div>
    </div>
  );
}
