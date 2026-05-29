import React, { useState, useEffect, useRef } from 'react';
import styles from './Activity2.module.css';
import config from './Activity2.config.json';

const GRID_SIZE = 5;

// Level definitions: start, target, obstacles
const LEVELS = [
  {
    start: { x: 0, y: 0, dir: 'EAST' }, // 0: north, 1: east, 2: south, 3: west
    target: { x: 4, y: 0 },
    obstacles: []
  },
  {
    start: { x: 0, y: 0, dir: 'EAST' },
    target: { x: 4, y: 4 },
    obstacles: [{ x: 2, y: 0 }, { x: 2, y: 1 }, { x: 2, y: 2 }]
  },
  {
    start: { x: 0, y: 4, dir: 'NORTH' },
    target: { x: 4, y: 0 },
    obstacles: [{ x: 1, y: 3 }, { x: 2, y: 2 }, { x: 3, y: 1 }]
  }
];

export default function Activity2() {
  const [level, setLevel] = useState(0);
  const [robot, setRobot] = useState(LEVELS[0].start);
  const [instructions, setInstructions] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, running, success, fail

  useEffect(() => {
    resetLevel();
  }, [level]);

  const resetLevel = () => {
    setRobot(LEVELS[level].start);
    setInstructions([]);
    setStatus('idle');
    setIsRunning(false);
  };

  const addInstruction = (cmd) => {
    if (isRunning) return;
    setInstructions([...instructions, cmd]);
  };

  const removeInstruction = (index) => {
    if (isRunning) return;
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  const runProgram = async () => {
    if (instructions.length === 0 || isRunning) return;
    setIsRunning(true);
    setStatus('running');

    let current = { ...LEVELS[level].start };
    setRobot(current);

    for (let cmd of instructions) {
      await delay(500);
      let next = { ...current };

      if (cmd === 'FORWARD') {
        if (current.dir === 'NORTH') next.y -= 1;
        else if (current.dir === 'EAST') next.x += 1;
        else if (current.dir === 'SOUTH') next.y += 1;
        else if (current.dir === 'WEST') next.x -= 1;
      } else if (cmd === 'LEFT') {
        const dirs = ['NORTH', 'WEST', 'SOUTH', 'EAST'];
        next.dir = dirs[(dirs.indexOf(current.dir) + 1) % 4];
      } else if (cmd === 'RIGHT') {
        const dirs = ['NORTH', 'EAST', 'SOUTH', 'WEST'];
        next.dir = dirs[(dirs.indexOf(current.dir) + 1) % 4];
      }

      // Check bounds
      if (next.x < 0 || next.x >= GRID_SIZE || next.y < 0 || next.y >= GRID_SIZE) {
        setStatus('fail');
        setIsRunning(false);
        return;
      }

      // Check obstacles
      const hitObstacle = LEVELS[level].obstacles.some(o => o.x === next.x && o.y === next.y);
      if (hitObstacle) {
        setStatus('fail');
        setIsRunning(false);
        return;
      }

      current = next;
      setRobot(current);
    }

    await delay(300);
    if (current.x === LEVELS[level].target.x && current.y === LEVELS[level].target.y) {
      setStatus('success');
    } else {
      setStatus('fail');
    }
    setIsRunning(false);
  };

  const renderGrid = () => {
    let cells = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const isTarget = LEVELS[level].target.x === x && LEVELS[level].target.y === y;
        const isObstacle = LEVELS[level].obstacles.some(o => o.x === x && o.y === y);
        const isRobot = robot.x === x && robot.y === y;
        
        let content = null;
        if (isRobot) {
          const rotation = { 'NORTH': 0, 'EAST': 90, 'SOUTH': 180, 'WEST': -90 }[robot.dir];
          content = <div className={styles.robot} style={{ transform: `rotate(${rotation}deg)` }}>🤖</div>;
        } else if (isTarget) {
          content = <div className={styles.target}>⭐</div>;
        } else if (isObstacle) {
          content = <div className={styles.obstacle}>🧱</div>;
        }

        cells.push(
          <div key={`${x}-${y}`} className={styles.cell}>
            {content}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{config.title}</h1>
        <p>{config.objective}</p>
        <div className={styles.levelIndicator}>Level {level + 1} of {LEVELS.length}</div>
      </header>

      <div className={styles.mainLayout}>
        <div className={styles.gameArea}>
          <div className={styles.grid}>
            {renderGrid()}
          </div>
          
          <div className={styles.statusArea}>
            {status === 'success' && <p className={styles.success}>🎉 Goal reached!</p>}
            {status === 'fail' && <p className={styles.fail}>💥 Oops! Try again.</p>}
            {status === 'running' && <p className={styles.running}>Robot is moving...</p>}
          </div>

          <div className={styles.controls}>
            {status === 'success' && level < LEVELS.length - 1 ? (
              <button className={styles.nextBtn} onClick={() => setLevel(level + 1)}>Next Level</button>
            ) : (
              <>
                <button className={styles.runBtn} onClick={runProgram} disabled={isRunning || instructions.length === 0}>
                  ▶️ Run Program
                </button>
                <button className={styles.resetBtn} onClick={resetLevel} disabled={isRunning}>
                  🔄 Reset
                </button>
              </>
            )}
          </div>
        </div>

        <div className={styles.instructionArea}>
          <h3>Available Commands</h3>
          <div className={styles.commandBtns}>
            <button onClick={() => addInstruction('FORWARD')} disabled={isRunning}>⬆️ Forward</button>
            <button onClick={() => addInstruction('LEFT')} disabled={isRunning}>↩️ Turn Left</button>
            <button onClick={() => addInstruction('RIGHT')} disabled={isRunning}>↪️ Turn Right</button>
          </div>

          <h3>Program</h3>
          <div className={styles.programList}>
            {instructions.length === 0 && <p className={styles.emptyProgram}>Add commands here...</p>}
            {instructions.map((cmd, i) => (
              <div key={i} className={styles.programItem} onClick={() => removeInstruction(i)}>
                {cmd === 'FORWARD' ? '⬆️ Move Forward' : cmd === 'LEFT' ? '↩️ Turn Left' : '↪️ Turn Right'}
                <span className={styles.removeIcon}>✖</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
