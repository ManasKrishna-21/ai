import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity12.config.json';
import styles from './Activity12.module.css';
import { Trash2 } from 'lucide-react';

const GRID_SIZE = 3;

// Target pattern: 
// [red, white, blue]
// [white, green, white]
// [red, white, blue]
const TARGET_GRID = [
  ['#ef4444', null, '#3b82f6'],
  [null, '#10b981', null],
  ['#ef4444', null, '#3b82f6']
];

export default function Activity12() {
  const { markComplete } = useProgress(config.id);
  
  const [program, setProgram] = useState([]);
  const [grid, setGrid] = useState(Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(null)));
  const [robotPos, setRobotPos] = useState({ r: 0, c: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [feedback, setFeedback] = useState(null);

  const addCommand = (type, value) => {
    if (isRunning) return;
    setProgram(prev => [...prev, { id: Date.now(), type, value }]);
    setFeedback(null);
  };

  const removeCommand = (index) => {
    if (isRunning) return;
    setProgram(prev => prev.filter((_, i) => i !== index));
    setFeedback(null);
  };

  const resetCanvas = () => {
    if (isRunning) return;
    setGrid(Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(null)));
    setRobotPos({ r: 0, c: 0 });
    setFeedback(null);
  };

  const clearProgram = () => {
    if (isRunning) return;
    setProgram([]);
    resetCanvas();
  };

  const checkWin = (finalGrid) => {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (finalGrid[r][c] !== TARGET_GRID[r][c]) {
          return false;
        }
      }
    }
    return true;
  };

  const runProgram = async () => {
    if (program.length === 0 || isRunning) return;
    
    setIsRunning(true);
    resetCanvas();
    
    let currentR = 0;
    let currentC = 0;
    let currentColor = null;
    let currentGrid = Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(null));
    
    setRobotPos({ r: 0, c: 0 });
    setGrid(currentGrid);

    for (let i = 0; i < program.length; i++) {
      setActiveStep(i);
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const cmd = program[i];
      
      if (cmd.type === 'color') {
        currentColor = cmd.value;
      } else if (cmd.type === 'move') {
        if (cmd.value === 'up' && currentR > 0) currentR--;
        if (cmd.value === 'down' && currentR < GRID_SIZE - 1) currentR++;
        if (cmd.value === 'left' && currentC > 0) currentC--;
        if (cmd.value === 'right' && currentC < GRID_SIZE - 1) currentC++;
      } else if (cmd.type === 'paint') {
        if (currentColor) {
          currentGrid[currentR] = [...currentGrid[currentR]];
          currentGrid[currentR][currentC] = currentColor;
          setGrid([...currentGrid]);
        }
      }
      
      setRobotPos({ r: currentR, c: currentC });
    }
    
    setActiveStep(-1);
    setIsRunning(false);
    
    if (checkWin(currentGrid)) {
      setFeedback({ type: 'success', msg: '🎉 Perfect Match! You are a master painter.' });
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: 'Not quite! Keep tweaking your code to match the target.' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {/* Left Side: Canvases */}
        <div className={styles.canvasPanel}>
          <div className={styles.grids}>
            
            <div className={styles.gridWrapper}>
              <span className={styles.gridTitle}>Target Pattern</span>
              <div className={styles.grid}>
                {TARGET_GRID.map((row, r) => 
                  row.map((color, c) => (
                    <div key={`target-${r}-${c}`} className={styles.cell} style={{ backgroundColor: color || 'white' }}></div>
                  ))
                )}
              </div>
            </div>

            <div className={styles.gridWrapper}>
              <span className={styles.gridTitle}>Your Canvas</span>
              <div className={styles.grid}>
                {grid.map((row, r) => 
                  row.map((color, c) => {
                    const hasRobot = r === robotPos.r && c === robotPos.c;
                    return (
                      <div key={`canvas-${r}-${c}`} className={styles.cell} style={{ backgroundColor: color || 'white' }}>
                        {hasRobot && <div className={styles.robot}>🤖</div>}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>
          
          {feedback && (
            <div className={`${styles.feedback} ${styles[feedback.type]}`}>
              {feedback.msg}
            </div>
          )}
        </div>

        {/* Right Side: Code Editor */}
        <div className={styles.controlsPanel}>
          
          <div>
            <h4 style={{ margin: '0 0 10px 0', color: 'var(--text-secondary)' }}>Commands</h4>
            <div className={styles.commandPalette}>
              <button className={`${styles.cmdBtn} ${styles.colorBtn} ${styles.red}`} onClick={() => addCommand('color', '#ef4444')} disabled={isRunning}>Set Red</button>
              <button className={`${styles.cmdBtn} ${styles.colorBtn} ${styles.blue}`} onClick={() => addCommand('color', '#3b82f6')} disabled={isRunning}>Set Blue</button>
              <button className={`${styles.cmdBtn} ${styles.colorBtn} ${styles.green}`} onClick={() => addCommand('color', '#10b981')} disabled={isRunning}>Set Green</button>
              <button className={styles.cmdBtn} onClick={() => addCommand('paint', 'paint')} disabled={isRunning}>🖌️ Paint</button>
              <button className={styles.cmdBtn} onClick={() => addCommand('move', 'up')} disabled={isRunning}>⬆️ Move</button>
              <button className={styles.cmdBtn} onClick={() => addCommand('move', 'down')} disabled={isRunning}>⬇️ Move</button>
              <button className={styles.cmdBtn} onClick={() => addCommand('move', 'left')} disabled={isRunning}>⬅️ Move</button>
              <button className={styles.cmdBtn} onClick={() => addCommand('move', 'right')} disabled={isRunning}>➡️ Move</button>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 10px 0', color: 'var(--text-secondary)' }}>Program Sequence</h4>
            <div className={styles.programArea}>
              {program.length === 0 && <span style={{ opacity: 0.5 }}>Click commands to build your program...</span>}
              {program.map((cmd, i) => (
                <div key={cmd.id} className={`${styles.programStep} ${activeStep === i ? styles.active : ''}`}>
                  <span>{i + 1}. {cmd.type.toUpperCase()} {cmd.value === 'paint' ? '' : cmd.value.toUpperCase()}</span>
                  <button className={styles.removeBtn} onClick={() => removeCommand(i)} disabled={isRunning}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <button className={`${styles.btn} ${styles.btnClear}`} onClick={clearProgram} disabled={isRunning}>Clear</button>
            <button className={`${styles.btn} ${styles.btnRun}`} onClick={runProgram} disabled={isRunning || program.length === 0}>
              Run Code
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
