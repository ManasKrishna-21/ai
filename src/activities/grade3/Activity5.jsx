import React, { useState, useRef, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const INITIAL_STEPS = [
  { id: 'pour', label: 'Pour water', icon: '💧' },
  { id: 'walk', label: 'Walk to plant', icon: '🚶' },
  { id: 'pickup', label: 'Pick up watering can', icon: '🪣' },
  { id: 'find', label: 'Find the plant', icon: '🪴' }
];

const CORRECT_ORDER = ['find', 'pickup', 'walk', 'pour'];

export default function Activity5() {
  const { markComplete } = useProgress(config.id);
  
  const [steps, setSteps] = useState([...INITIAL_STEPS]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  
  const [isRunning, setIsRunning] = useState(false);
  const [robotState, setRobotState] = useState({ posX: 0, hasCan: false, action: 'idle' });
  const [plantState, setPlantState] = useState('dry');
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (e, index) => {
    if (isRunning) return;
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (!isRunning && draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    setDragOverIndex(null);
    if (draggedIndex === null || isRunning) return;

    const newSteps = [...steps];
    const draggedItem = newSteps[draggedIndex];
    
    // Remove from old pos
    newSteps.splice(draggedIndex, 1);
    // Insert at new pos
    newSteps.splice(index, 0, draggedItem);
    
    setSteps(newSteps);
    setDraggedIndex(null);
    setFeedback(null);
  };

  const runAlgorithm = async () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setFeedback(null);
    setRobotState({ posX: 0, hasCan: false, action: 'idle' });
    setPlantState('dry');

    let currentHasCan = false;
    let currentPosX = 0;
    let crashed = false;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i].id;
      
      await new Promise(resolve => setTimeout(resolve, 800));

      if (step === 'find') {
        // Look around
        setRobotState(prev => ({ ...prev, action: 'searching' }));
      } else if (step === 'pickup') {
        currentHasCan = true;
        setRobotState(prev => ({ ...prev, hasCan: true }));
      } else if (step === 'walk') {
        currentPosX = 200;
        setRobotState(prev => ({ ...prev, posX: 200 }));
      } else if (step === 'pour') {
        if (!currentHasCan) {
          setFeedback({ type: 'error', msg: 'Crash! The robot tried to pour water but had no watering can.' });
          crashed = true;
          break;
        }
        if (currentPosX < 100) {
          setFeedback({ type: 'error', msg: 'Crash! The robot poured water on the floor because it was too far from the plant.' });
          crashed = true;
          break;
        }
        
        // Success pour
        setRobotState(prev => ({ ...prev, action: 'pouring' }));
        setPlantState('watered');
      }
    }

    await new Promise(resolve => setTimeout(resolve, 800));
    setIsRunning(false);

    if (!crashed) {
      const currentOrder = steps.map(s => s.id);
      if (JSON.stringify(currentOrder) === JSON.stringify(CORRECT_ORDER)) {
        setFeedback({ type: 'success', msg: '🎉 Perfect Algorithm! The plant is happy.' });
        setIsFinished(true);
        markComplete();
      } else {
        setFeedback({ type: 'error', msg: 'The robot survived, but the algorithm was not perfectly efficient. Try again.' });
      }
    }
  };

  const handleReset = () => {
    if (isRunning) return;
    setRobotState({ posX: 0, hasCan: false, action: 'idle' });
    setPlantState('dry');
    setFeedback(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Algorithm Expert! 🎉</h2>
            <p>You wrote exact instructions for the AI robot.</p>
          </div>
        ) : (
          <>
            <div className={styles.codePanel}>
              
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>{config.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Drag blocks to give exact step-by-step instructions.</p>
              </div>

              <div className={styles.instructionList}>
                {steps.map((step, i) => (
                  <div
                    key={step.id}
                    className={`
                      ${styles.instructionBlock} 
                      ${draggedIndex === i ? styles.dragging : ''}
                      ${dragOverIndex === i ? styles.dragOver : ''}
                    `}
                    draggable
                    onDragStart={(e) => handleDragStart(e, i)}
                    onDragOver={(e) => handleDragOver(e, i)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, i)}
                  >
                    <span className={styles.blockIcon}>{step.icon}</span>
                    <span>{i + 1}. {step.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.controls}>
                <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Reset</button>
                <button className={`${styles.btn} ${styles.btnRun}`} onClick={runAlgorithm} disabled={isRunning}>
                  Run Algorithm
                </button>
              </div>

            </div>

            <div className={styles.simulationPanel}>
              
              <div className={styles.simScreen}>
                
                <div 
                  className={styles.robot}
                  style={{ transform: `translateX(${robotState.posX}px)` }}
                >
                  {robotState.hasCan ? '🤖🪣' : '🤖'}
                  {robotState.action === 'searching' && <span style={{ position: 'absolute', top: -30, fontSize: '1.5rem' }}>❓</span>}
                  {robotState.action === 'pouring' && <span style={{ position: 'absolute', top: 20, right: -20, fontSize: '1.5rem' }}>💧</span>}
                </div>
                
                <div className={`${styles.plant} ${plantState === 'watered' ? styles.watered : ''}`}>
                  🪴
                </div>

              </div>

              {feedback && (
                <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                  {feedback.msg}
                </div>
              )}

            </div>
          </>
        )}

      </div>
    </div>
  );
}
