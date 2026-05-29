import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

const GRID_SIZE = 4;
const OBSTACLES = [
  { r: 1, c: 1 },
  { r: 2, c: 2 }
];

export default function Activity11() {
  const { markComplete } = useProgress(config.id);

  const [pathSteps, setPathSteps] = useState([]); // Array of 'R', 'D', 'L', 'U'
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  // Compute current robot position based on steps
  let robotPos = { r: 0, c: 0 };
  const robotVisited = [{ r: 0, c: 0 }];

  for (const step of pathSteps) {
    let nextPos = { ...robotPos };
    if (step === 'R') nextPos.c = Math.min(nextPos.c + 1, GRID_SIZE - 1);
    if (step === 'L') nextPos.c = Math.max(nextPos.c - 1, 0);
    if (step === 'D') nextPos.r = Math.min(nextPos.r + 1, GRID_SIZE - 1);
    if (step === 'U') nextPos.r = Math.max(nextPos.r - 1, 0);

    robotPos = nextPos;
    robotVisited.push(nextPos);
  }

  const handleAddDirection = (dir) => {
    if (pathSteps.length >= 10) {
      setFeedback({ type: 'error', msg: 'Maximum steps reached! Reset and optimize.' });
      return;
    }
    setPathSteps(prev => [...prev, dir]);
    setFeedback(null);
  };

  const handleRemoveStep = (idx) => {
    setPathSteps(prev => prev.filter((_, i) => i !== idx));
    setFeedback(null);
  };

  const handleVerify = () => {
    // 1. Did robot reach battery (3,3)?
    if (robotPos.r !== 3 || robotPos.c !== 3) {
      setFeedback({ type: 'error', msg: 'The robot did not reach the battery destination! Keep planning.' });
      return;
    }

    // 2. Did robot hit any obstacles?
    const hitObstacle = robotVisited.some(pos => 
      OBSTACLES.some(obs => obs.r === pos.r && obs.c === pos.c)
    );

    if (hitObstacle) {
      setFeedback({ type: 'error', msg: 'Oh no! The robot crashed into an obstacle block.' });
      return;
    }

    // 3. Is it optimized (shortest path)?
    // The Manhattan distance from (0,0) to (3,3) is 6 steps. Any path without backtracking is 6 steps.
    if (pathSteps.length > 6) {
      setFeedback({ 
        type: 'error', 
        msg: `Robot reached the battery in ${pathSteps.length} steps, but that is NOT the shortest route. Can you do it in 6 steps?` 
      });
      return;
    }

    setFeedback({ type: 'success', msg: '🎉 Success! You calculated the optimal path avoiding all obstacles.' });
    setTimeout(() => {
      setIsFinished(true);
      markComplete();
    }, 2500);
  };

  const handleReset = () => {
    setPathSteps([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Algorithm Complete! 🎉</h2>
            <p>You calculated the optimal path planning matrix sequence for the rover.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Guide the Robot 🤖 to the Battery 🔋 avoiding grey obstacles in exactly 6 steps.</p>
      </div>

      <div className={styles.workspace}>
        {/* Left: Grid Map */}
        <div className={styles.gridSection}>
          <div className={styles.grid}>
            {Array.from({ length: GRID_SIZE }).map((_, r) => (
              Array.from({ length: GRID_SIZE }).map((_, c) => {
                const isRobot = robotPos.r === r && robotPos.c === c;
                const isObstacle = OBSTACLES.some(obs => obs.r === r && obs.c === c);
                const isDest = r === 3 && c === 3;
                const isVisited = robotVisited.some(pos => pos.r === r && pos.c === c);

                let cellClass = styles.cell;
                if (isObstacle) cellClass += ` ${styles.obstacle}`;
                else if (isDest) cellClass += ` ${styles.destination}`;
                else if (isVisited) cellClass += ` ${styles.robotPath}`;

                return (
                  <div key={`${r}-${c}`} className={cellClass}>
                    {isRobot ? '🤖' : isDest ? '🔋' : isObstacle ? '🧱' : ''}
                  </div>
                );
              })
            ))}
          </div>
        </div>

        {/* Right: Path Controls */}
        <div className={styles.plannerSection}>
          <div className={styles.buttonsGrid}>
            <button className={styles.arrowBtn} onClick={() => handleAddDirection('U')}>▲ Up</button>
            <button className={styles.arrowBtn} onClick={() => handleAddDirection('D')}>▼ Down</button>
            <button className={styles.arrowBtn} onClick={() => handleAddDirection('L')}>◀ Left</button>
            <button className={styles.arrowBtn} onClick={() => handleAddDirection('R')}>▶ Right</button>
          </div>

          <div>Planned Path Sequence:</div>
          <div className={styles.pathTrack}>
            {pathSteps.map((step, idx) => (
              <div 
                key={idx} 
                className={styles.pathNode}
                onClick={() => handleRemoveStep(idx)}
              >
                {step === 'U' ? '▲ Up' : step === 'D' ? '▼ Down' : step === 'L' ? '◀ Left' : '▶ Right'} ✕
              </div>
            ))}
            {pathSteps.length === 0 && <span style={{ color: 'var(--text-secondary)' }}>Click arrow directions to plan path...</span>}
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Run Algorithm</button>
        </div>
      </div>
    </div>
  );
}
