import React, { useState, useEffect, useCallback } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

// 0: path, 1: wall
const MAZE_LAYOUT = [
  [0, 0, 1, 1, 1],
  [1, 0, 0, 0, 1],
  [1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0],
  [1, 0, 1, 1, 0]
];

const START_POS = { r: 0, c: 0 };
const END_POS = { r: 4, c: 4 };

const DIRS = {
  UP: { icon: '⬆️', dr: -1, dc: 0 },
  DOWN: { icon: '⬇️', dr: 1, dc: 0 },
  LEFT: { icon: '⬅️', dr: 0, dc: -1 },
  RIGHT: { icon: '➡️', dr: 0, dc: 1 }
};

export default function Activity10() {
  const { markComplete } = useProgress(config.id);
  
  const [sequence, setSequence] = useState([]);
  const [pos, setPos] = useState(START_POS);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState(null);

  const addCommand = (cmd) => {
    if (isRunning) return;
    setSequence(prev => [...prev, cmd]);
    setStatus(null);
  };

  const clearSequence = () => {
    if (isRunning) return;
    setSequence([]);
    setPos(START_POS);
    setStatus(null);
  };

  const runSequence = useCallback(async () => {
    if (sequence.length === 0 || isRunning) return;
    
    setIsRunning(true);
    setStatus(null);
    setPos(START_POS); // reset to start
    
    let currentR = START_POS.r;
    let currentC = START_POS.c;
    
    for (let i = 0; i < sequence.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const cmd = sequence[i];
      const move = DIRS[cmd];
      
      const nextR = currentR + move.dr;
      const nextC = currentC + move.dc;
      
      // Check boundaries and walls
      if (
        nextR < 0 || nextR > 4 || 
        nextC < 0 || nextC > 4 || 
        MAZE_LAYOUT[nextR][nextC] === 1
      ) {
        setStatus({ type: 'error', msg: 'Crash! You hit a wall or went out of bounds.' });
        setIsRunning(false);
        return;
      }
      
      currentR = nextR;
      currentC = nextC;
      setPos({ r: currentR, c: currentC });
    }
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (currentR === END_POS.r && currentC === END_POS.c) {
      setStatus({ type: 'success', msg: '🎉 You reached the goal! Great navigation!' });
      markComplete();
    } else {
      setStatus({ type: 'error', msg: 'You stopped before reaching the star. Add more commands!' });
    }
    
    setIsRunning(false);
  }, [sequence, isRunning, markComplete]);

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {/* Left: Maze */}
        <div className={styles.mazePanel}>
          <h3>Navigate the Maze</h3>
          <div className={styles.mazeGrid}>
            {MAZE_LAYOUT.map((row, r) => 
              row.map((cell, c) => {
                const isWall = cell === 1;
                const isStart = r === START_POS.r && c === START_POS.c;
                const isEnd = r === END_POS.r && c === END_POS.c;
                const hasChar = r === pos.r && c === pos.c;
                
                return (
                  <div key={`${r}-${c}`} className={`${styles.cell} ${isWall ? styles.wall : styles.path}`}>
                    {isEnd && !hasChar && <span>⭐</span>}
                    {hasChar && <div className={styles.character}>🤖</div>}
                  </div>
                );
              })
            )}
          </div>
          
          {status && (
            <div className={`${styles.status} ${styles[status.type]}`}>
              {status.msg}
            </div>
          )}
        </div>

        {/* Right: Controls */}
        <div className={styles.controlsPanel}>
          <h3>Write the Algorithm</h3>
          
          <div className={styles.dpad}>
            <button className={`${styles.dpadBtn} ${styles.up}`} onClick={() => addCommand('UP')} disabled={isRunning}>⬆️</button>
            <button className={`${styles.dpadBtn} ${styles.left}`} onClick={() => addCommand('LEFT')} disabled={isRunning}>⬅️</button>
            <button className={`${styles.dpadBtn} ${styles.right}`} onClick={() => addCommand('RIGHT')} disabled={isRunning}>➡️</button>
            <button className={`${styles.dpadBtn} ${styles.down}`} onClick={() => addCommand('DOWN')} disabled={isRunning}>⬇️</button>
          </div>

          <div className={styles.sequenceBox}>
            {sequence.length === 0 && <span style={{color: 'var(--text-secondary)', opacity: 0.5}}>Commands will appear here...</span>}
            {sequence.map((cmd, i) => (
              <div key={i} className={styles.seqItem}>{DIRS[cmd].icon}</div>
            ))}
          </div>

          <div className={styles.actionBtns}>
            <button className={`${styles.btn} ${styles.btnClear}`} onClick={clearSequence} disabled={isRunning}>
              Clear
            </button>
            <button className={`${styles.btn} ${styles.btnRun}`} onClick={runSequence} disabled={isRunning || sequence.length === 0}>
              Run
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
