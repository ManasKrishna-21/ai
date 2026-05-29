import React, { useState, useRef, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

// Grid is 4x4.
// Directions: 0: Up, 1: Right, 2: Down, 3: Left
const LEVELS = [
  {
    maze: [
      ['start', 'red', 'empty', 'empty'],
      ['empty', 'red', 'empty', 'empty'],
      ['empty', 'target', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'empty']
    ],
    startPos: { r: 0, c: 0, dir: 1 }, // facing right
    // Target is at 2, 1.
    // Logic: moving right -> hits red (0,1) -> turn right (facing down) -> moves down -> hits red (1,1) -> (need to continue down, so if red, go straight, or if red turn right if start was something else).
    // Let's design a simpler path that requires specific turns based on color.
  }
];

// Let's redesign a simple deterministic maze.
// Robot starts at 0,0 facing Right.
// It moves forward until it hits a wall or a colored tile.
// If it hits a colored tile, it executes the rule for that color, then continues moving.
const MAZES = [
  {
    // Level 1: One turn needed
    grid: [
      ['start', 'empty', 'red', 'empty'],
      ['empty', 'empty', 'target', 'empty'],
      ['empty', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'empty']
    ],
    startPos: { r: 0, c: 0, dir: 1 }, // face Right
    requiredTurns: { red: 'right', blue: 'straight', green: 'straight' } 
    // At red(0,2), robot facing Right. Needs to turn Right to face Down (dir 2) to hit target(1,2).
  },
  {
    // Level 2: Two turns
    grid: [
      ['start', 'empty', 'red', 'empty'],
      ['empty', 'empty', 'blue', 'empty'],
      ['empty', 'empty', 'target', 'empty'],
      ['empty', 'empty', 'empty', 'empty']
    ],
    startPos: { r: 0, c: 0, dir: 1 },
    // At red(0,2) face Right -> turn Right -> face Down
    // At blue(1,2) face Down -> need to continue down to target(2,2), so blue = straight
    requiredTurns: { red: 'right', blue: 'straight', green: 'straight' }
  },
  {
    // Level 3: Complex
    grid: [
      ['start', 'red', 'empty', 'empty'],
      ['empty', 'green', 'blue', 'empty'],
      ['empty', 'empty', 'target', 'empty'],
      ['empty', 'empty', 'empty', 'empty']
    ],
    startPos: { r: 0, c: 0, dir: 1 },
    // Start at (0,0) dir 1 (Right).
    // hits red(0,1). turn Right -> dir 2 (Down).
    // moves down to green(1,1). turn Left -> dir 1 (Right).
    // moves right to blue(1,2). turn Right -> dir 2 (Down).
    // moves down to target(2,2).
    requiredTurns: { red: 'right', blue: 'right', green: 'left' } 
  }
];

const DIR_OFFSETS = [
  { dr: -1, dc: 0 }, // 0: Up
  { dr: 0, dc: 1 },  // 1: Right
  { dr: 1, dc: 0 },  // 2: Down
  { dr: 0, dc: -1 }  // 3: Left
];

const DIR_CLASSES = ['dir-up', 'dir-right', 'dir-down', 'dir-left'];

export default function Activity8() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  
  // User Rules
  const [rules, setRules] = useState({ red: 'straight', blue: 'straight', green: 'straight' });
  
  // Simulation State
  const [robotPos, setRobotPos] = useState({ r: MAZES[0].startPos.r, c: MAZES[0].startPos.c, dir: MAZES[0].startPos.dir });
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = MAZES[currentLevel];
  
  const simulationRef = useRef(null);

  // Initialize robot pos on level change
  useEffect(() => {
    if (levelData) {
      setRobotPos({ r: levelData.startPos.r, c: levelData.startPos.c, dir: levelData.startPos.dir });
      setRules({ red: 'straight', blue: 'straight', green: 'straight' });
    }
  }, [currentLevel, levelData]);

  const handleRuleChange = (color, value) => {
    setRules(prev => ({ ...prev, [color]: value }));
  };

  const handleReset = () => {
    if (simulationRef.current) clearInterval(simulationRef.current);
    setIsRunning(false);
    setRobotPos({ r: levelData.startPos.r, c: levelData.startPos.c, dir: levelData.startPos.dir });
    setFeedback(null);
  };

  const runSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setFeedback(null);
    setRobotPos({ r: levelData.startPos.r, c: levelData.startPos.c, dir: levelData.startPos.dir });

    let currentR = levelData.startPos.r;
    let currentC = levelData.startPos.c;
    let currentDir = levelData.startPos.dir;

    simulationRef.current = setInterval(() => {
      // 1. Process current tile if it's a color
      const tile = levelData.grid[currentR][currentC];
      
      if (['red', 'blue', 'green'].includes(tile)) {
        const turnAction = rules[tile];
        if (turnAction === 'right') {
          currentDir = (currentDir + 1) % 4;
        } else if (turnAction === 'left') {
          currentDir = (currentDir + 3) % 4;
        } else if (turnAction === 'reverse') {
          currentDir = (currentDir + 2) % 4;
        }
        // update dir visually immediately
        setRobotPos(prev => ({ ...prev, dir: currentDir }));
      }

      // 2. Check if target reached
      if (tile === 'target') {
        clearInterval(simulationRef.current);
        setFeedback({ type: 'success', msg: 'Target Reached!' });
        setTimeout(() => {
          if (currentLevel < MAZES.length - 1) {
            setCurrentLevel(prev => prev + 1);
            setIsRunning(false);
            setFeedback(null);
          } else {
            setIsFinished(true);
            setIsRunning(false);
            markComplete();
          }
        }, 1500);
        return;
      }

      // 3. Move forward
      const nextR = currentR + DIR_OFFSETS[currentDir].dr;
      const nextC = currentC + DIR_OFFSETS[currentDir].dc;

      // Check bounds
      if (nextR < 0 || nextR > 3 || nextC < 0 || nextC > 3) {
        clearInterval(simulationRef.current);
        setFeedback({ type: 'error', msg: 'Oops! Robot crashed into the wall.' });
        setIsRunning(false);
        return;
      }

      currentR = nextR;
      currentC = nextC;
      
      setRobotPos({ r: currentR, c: currentC, dir: currentDir });

    }, 800); // Step every 800ms
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (simulationRef.current) clearInterval(simulationRef.current);
    };
  }, []);

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Conditional Master! 🎉</h2>
            <p>You correctly programmed rules for the robot to follow.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>Conditionals Maze</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Set the rules so the robot reaches the star! Level {currentLevel + 1}</p>
      </div>

      <div className={styles.workspace}>
        
        {/* Rules Panel */}
        <div className={styles.rulesPanel}>
          <h4 style={{ margin: 0, textAlign: 'center' }}>Logic Rules</h4>
          
          {['red', 'blue', 'green'].map(color => (
            <div key={color} className={styles.ruleBlock}>
              <div className={styles.ruleHeader}>
                IF tile is <div className={styles.colorBox} style={{ background: `var(--accent-${color === 'red' ? 'danger' : color === 'blue' ? 'primary' : 'success'})` }} />
              </div>
              <div className={styles.ruleBody}>
                THEN turn 
                <select 
                  className={styles.dirSelect}
                  value={rules[color]}
                  onChange={(e) => handleRuleChange(color, e.target.value)}
                  disabled={isRunning}
                >
                  <option value="straight">Straight</option>
                  <option value="right">Right</option>
                  <option value="left">Left</option>
                  <option value="reverse">Around</option>
                </select>
              </div>
            </div>
          ))}

          <div className={styles.controls} style={{ marginTop: 'auto' }}>
            <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Reset</button>
            <button className={`${styles.btn} ${styles.btnRun}`} onClick={runSimulation} disabled={isRunning}>Run Robot</button>
          </div>
        </div>

        {/* Maze Area */}
        <div className={styles.mazeArea}>
          
          <div className={styles.mazeGrid}>
            {levelData.grid.map((row, r) => (
              row.map((cell, c) => {
                let cellClass = styles.mazeCell;
                if (cell === 'red') cellClass += ` ${styles['path-red']}`;
                if (cell === 'blue') cellClass += ` ${styles['path-blue']}`;
                if (cell === 'green') cellClass += ` ${styles['path-green']}`;
                
                return (
                  <div key={`${r}-${c}`} className={cellClass}>
                    {cell === 'start' && '🚩'}
                    {cell === 'target' && '⭐'}
                  </div>
                );
              })
            ))}

            {/* Robot Overlay */}
            <div 
              className={`${styles.robot} ${styles[DIR_CLASSES[robotPos.dir]]}`}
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
