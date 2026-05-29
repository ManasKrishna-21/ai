import React, { useState, useEffect } from 'react';
import { CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const GRID_SIZE = 5;

// The correct pattern for a smiley face
const TARGET_PATTERN = [
  { r: 1, c: 1 }, // (0-indexed 1 is Row 2, Col 2) -> (1,1)
  { r: 1, c: 3 }, // Row 2, Col 4
  { r: 3, c: 0 }, // Row 4, Col 1
  { r: 3, c: 4 }, // Row 4, Col 5
  { r: 4, c: 1 }, // Row 5, Col 2
  { r: 4, c: 2 }, // Row 5, Col 3
  { r: 4, c: 3 }, // Row 5, Col 4
];

const INSTRUCTIONS = [
  "Color the square at Row 2, Column 2 (left eye).",
  "Color the square at Row 2, Column 4 (right eye).",
  "Color the square at Row 4, Column 1.",
  "Color the square at Row 4, Column 5.",
  "Color the squares at Row 5, Columns 2, 3, and 4 to finish the smile!"
];

export default function Activity4() {
  const { markComplete } = useProgress(config.id);
  
  const [grid, setGrid] = useState(Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(false)));
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const toggleCell = (r, c) => {
    if (isFinished) return;
    const newGrid = [...grid];
    newGrid[r] = [...newGrid[r]];
    newGrid[r][c] = !newGrid[r][c];
    setGrid(newGrid);
  };

  const checkCompletion = () => {
    let isCorrect = true;
    let paintedCount = 0;

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const shouldBeFilled = TARGET_PATTERN.some(p => p.r === r && p.c === c);
        const isFilled = grid[r][c];
        
        if (isFilled) paintedCount++;
        
        if (shouldBeFilled !== isFilled) {
          isCorrect = false;
        }
      }
    }

    // Only mark complete if the user has reached the last step AND the drawing is perfect
    if (isCorrect && currentStep === INSTRUCTIONS.length && paintedCount === TARGET_PATTERN.length) {
      setIsFinished(true);
      markComplete();
    }
  };

  useEffect(() => {
    checkCompletion();
  }, [grid, currentStep]);

  const handleNextStep = () => {
    if (currentStep < INSTRUCTIONS.length) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setGrid(Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(false)));
    setCurrentStep(0);
    setIsFinished(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {/* Left Side: Instructions */}
        <div className={styles.instructionsPanel}>
          <h3>Algorithm Instructions</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            Read and follow these steps carefully to draw a picture.
          </p>
          
          <div className={styles.stepList}>
            {INSTRUCTIONS.map((instruction, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              const isLocked = index > currentStep;
              
              if (isLocked) return null; // Don't show future steps yet
              
              return (
                <div 
                  key={index} 
                  className={`${styles.stepItem} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}
                >
                  <div className={styles.stepNumber}>
                    {isCompleted ? <CheckCircle2 size={18} /> : index + 1}
                  </div>
                  <span className={styles.stepText}>{instruction}</span>
                </div>
              );
            })}
          </div>

          <div className={styles.controls}>
            <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>
              <RotateCcw size={16} /> Reset
            </button>
            <button 
              className={`${styles.btn} ${styles.btnNext}`} 
              onClick={handleNextStep}
              disabled={currentStep >= INSTRUCTIONS.length || isFinished}
            >
              Next Step <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Side: Drawing Grid */}
        <div className={styles.gridPanel}>
          <h3>Drawing Canvas</h3>
          
          <div className={styles.gridWrapper}>
            {/* Column Labels */}
            <div className={styles.colLabels}>
              {[1, 2, 3, 4, 5].map(c => <div key={`col-${c}`} className={styles.colLabel}>C{c}</div>)}
            </div>
            
            {grid.map((row, r) => (
              <div key={`row-${r}`} className={styles.rowWrapper}>
                {/* Row Label */}
                <div className={styles.rowLabel}>R{r + 1}</div>
                {/* Cells */}
                <div className={styles.gridRow}>
                  {row.map((cell, c) => (
                    <div
                      key={`cell-${r}-${c}`}
                      className={`${styles.gridCell} ${cell ? styles.filled : ''}`}
                      onClick={() => toggleCell(r, c)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {isFinished && (
            <div className={styles.celebration}>
              <h3>🎉 Success! 🎉</h3>
              <p>You followed the algorithm perfectly and drew a smiley face!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
