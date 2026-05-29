import React, { useState, useRef, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity19.config.json';
import styles from './Activity19.module.css';

// Maze setup:
// 0,0 is start. 3,3 is target.
// Path: Right, Right, Down, Down, Right, Down.
const MAZE = [
  ['start', 'path', 'path', 'wall'],
  ['wall', 'wall', 'path', 'wall'],
  ['wall', 'wall', 'path', 'path'],
  ['wall', 'wall', 'wall', 'target']
];

const CORRECT_PROGRAM = [
  { id: 0, cmd: 'right', label: 'Move Right' },
  { id: 1, cmd: 'right', label: 'Move Right' },
  { id: 2, cmd: 'down', label: 'Move Down' },
  { id: 3, cmd: 'down', label: 'Move Down' },
  { id: 4, cmd: 'right', label: 'Move Right' },
  { id: 5, cmd: 'down', label: 'Move Down' }
];

const BUGGY_PROGRAM = [
  { id: 0, cmd: 'right', label: 'Move Right' },
  { id: 1, cmd: 'right', label: 'Move Right' },
  { id: 2, cmd: 'down', label: 'Move Down' },
  { id: 3, cmd: 'up', label: 'Move Up' }, // The Bug! Should be Down.
  { id: 4, cmd: 'right', label: 'Move Right' },
  { id: 5, cmd: 'down', label: 'Move Down' }
];

export default function Activity19() {
  const { markComplete } = useProgress(config.id);
  
  const [program, setProgram] = useState([...BUGGY_PROGRAM]);
  const [robotPos, setRobotPos] = useState({ r: 0, c: 0, dir: 'right' });
  const [activeStep, setActiveStep] = useState(null);
  
  const [isRunning, setIsRunning] = useState(false);
  const [hasCrashed, setHasCrashed] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const loopRef = useRef(null);

  const handleFixBug = (index) => {
    if (isRunning) return;
    const newProg = [...program];
    
    // Toggle command logic for simplicity
    const currentCmd = newProg[index].cmd;
    let newCmd, newLabel;
    
    if (currentCmd === 'up') { newCmd = 'down'; newLabel = 'Move Down'; }
    else if (currentCmd === 'down') { newCmd = 'right'; newLabel = 'Move Right'; }
    else if (currentCmd === 'right') { newCmd = 'left'; newLabel = 'Move Left'; }
    else if (currentCmd === 'left') { newCmd = 'up'; newLabel = 'Move Up'; }
    
    newProg[index] = { ...newProg[index], cmd: newCmd, label: newLabel };
    setProgram(newProg);
    setFeedback(null);
  };

  const handleReset = () => {
    if (loopRef.current) clearInterval(loopRef.current);
    setIsRunning(false);
    setRobotPos({ r: 0, c: 0, dir: 'right' });
    setActiveStep(null);
    setHasCrashed(false);
    setFeedback(null);
  };

  const runProgram = () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setFeedback(null);
    setHasCrashed(false);
    setRobotPos({ r: 0, c: 0, dir: 'right' });

    let stepIndex = 0;
    let currR = 0;
    let currC = 0;

    loopRef.current = setInterval(() => {
      if (stepIndex >= program.length) {
        clearInterval(loopRef.current);
        setIsRunning(false);
        setActiveStep(null);
        evaluateEndPos(currR, currC);
        return;
      }

      const step = program[stepIndex];
      setActiveStep(stepIndex);
      
      let nextR = currR;
      let nextC = currC;

      if (step.cmd === 'up') nextR--;
      if (step.cmd === 'down') nextR++;
      if (step.cmd === 'left') nextC--;
      if (step.cmd === 'right') nextC++;

      // Check crash
      if (nextR < 0 || nextR > 3 || nextC < 0 || nextC > 3 || MAZE[nextR][nextC] === 'wall') {
        clearInterval(loopRef.current);
        setRobotPos({ r: nextR > 3 ? 3 : nextR < 0 ? 0 : nextR, c: nextC > 3 ? 3 : nextC < 0 ? 0 : nextC, dir: step.cmd });
        setHasCrashed(true);
        setIsRunning(false);
        setFeedback({ type: 'error', msg: `Crash! The robot hit a wall at step ${stepIndex + 1}.` });
        return;
      }

      currR = nextR;
      currC = nextC;
      setRobotPos({ r: currR, c: currC, dir: step.cmd });
      
      stepIndex++;

    }, 800);
  };

  const evaluateEndPos = (r, c) => {
    if (MAZE[r][c] === 'target') {
      setFeedback({ type: 'success', msg: '🎉 Bug Fixed! The robot reached the target.' });
      setIsFinished(true);
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: 'The robot stopped, but did not reach the target. Check the code!' });
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []);

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Master Debugger! 🎉</h2>
            <p>You successfully found and fixed the bug in the code.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>Find the Bug</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Click on a command block to change it and fix the code.</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.codePanel}>
          <h4 style={{ margin: 0, textAlign: 'center', color: 'var(--text-secondary)' }}>Robot Program</h4>
          
          <div className={styles.instructionList}>
            {program.map((step, i) => (
              <div 
                key={step.id} 
                className={`
                  ${styles.instructionBlock} 
                  ${activeStep === i ? styles.active : ''}
                  ${hasCrashed && activeStep === i ? styles.error : ''}
                `}
              >
                <span>{i + 1}. {step.label}</span>
                <button 
                  className={styles.bugFixBtn} 
                  onClick={() => handleFixBug(i)}
                  disabled={isRunning}
                >
                  Change
                </button>
              </div>
            ))}
          </div>

          <div className={styles.controls}>
            <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Reset</button>
            <button className={`${styles.btn} ${styles.btnRun}`} onClick={runProgram} disabled={isRunning}>
              Run Code
            </button>
          </div>
        </div>

        <div className={styles.mazeArea}>
          
          <div className={styles.mazeGrid}>
            {MAZE.map((row, r) => (
              row.map((cell, c) => (
                <div key={`${r}-${c}`} className={styles.mazeCell} style={{ background: cell === 'wall' ? 'var(--border-color)' : 'var(--bg-primary)' }}>
                  {cell === 'start' && '🚩'}
                  {cell === 'target' && '⭐'}
                </div>
              ))
            ))}

            {/* Robot Overlay */}
            <div 
              className={`${styles.robot} ${styles[`dir-${robotPos.dir}`]} ${hasCrashed ? styles.crashed : ''}`}
              style={{
                top: `calc(var(--robot-r) * (var(--cell-size) + var(--grid-gap)) + 4px)`,
                left: `calc(var(--robot-c) * (var(--cell-size) + var(--grid-gap)) + 4px)`,
                '--robot-r': robotPos.r,
                '--robot-c': robotPos.c,
              }}
            >
              🤖
            </div>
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
