import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

const INITIAL_STEPS = [
  { id: 'paint', label: 'Paint the Car', icon: '🎨' },
  { id: 'wheels', label: 'Attach Wheels', icon: '🛞' },
  { id: 'chassis', label: 'Build Chassis (Base)', icon: '🛹' },
  { id: 'body', label: 'Attach Body', icon: '🚙' }
];

const CORRECT_ORDER = ['chassis', 'wheels', 'body', 'paint'];

export default function Activity15() {
  const { markComplete } = useProgress(config.id);
  
  const [steps, setSteps] = useState([...INITIAL_STEPS]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  
  const [isRunning, setIsRunning] = useState(false);
  const [builtParts, setBuiltParts] = useState([]);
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

  const runConveyor = async () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setFeedback(null);
    setBuiltParts([]);

    let currentBuild = [];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      currentBuild.push(steps[i].id);
      setBuiltParts([...currentBuild]);
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    setIsRunning(false);

    const currentOrder = steps.map(s => s.id);
    
    if (JSON.stringify(currentOrder) === JSON.stringify(CORRECT_ORDER)) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! The car was built successfully.' });
      setIsFinished(true);
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: 'Oops! The factory crashed. Check the logical order.' });
    }
  };

  const handleReset = () => {
    if (isRunning) return;
    setBuiltParts([]);
    setFeedback(null);
  };

  // Helper to render visual car parts
  const renderCarPart = (partId) => {
    switch(partId) {
      case 'chassis': return <div key={partId} className={styles.carPart}>🛹</div>;
      case 'wheels': return <div key={partId} className={styles.carPart}>🛞</div>;
      case 'body': return <div key={partId} className={styles.carPart}>🚙</div>;
      case 'paint': return <div key={partId} className={styles.carPart}>✨</div>;
      default: return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Master Debugger! 🎉</h2>
            <p>You found the sequencing error and fixed the factory.</p>
          </div>
        ) : (
          <>
            <div className={styles.codePanel}>
              
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Fix the Factory</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Drag the instructions to the correct order.</p>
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
                <button className={`${styles.btn} ${styles.btnRun}`} onClick={runConveyor} disabled={isRunning}>
                  Run Conveyor
                </button>
              </div>

            </div>

            <div className={styles.factoryPanel}>
              
              <div className={styles.factoryScreen}>
                
                <div className={`${styles.carAssembly} ${isRunning ? styles.animating : ''}`}>
                  {builtParts.includes('paint') && renderCarPart('paint')}
                  {builtParts.includes('body') && renderCarPart('body')}
                  {builtParts.includes('wheels') && renderCarPart('wheels')}
                  {builtParts.includes('chassis') && renderCarPart('chassis')}
                </div>
                
                <div className={`${styles.conveyorBelt} ${isRunning ? styles.running : ''}`} />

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
