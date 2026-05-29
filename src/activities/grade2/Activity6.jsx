import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

const GRID_SIZE = 5;

const LEVELS = [
  { targetX: 3, targetY: 4 },
  { targetX: 1, targetY: 5 },
  { targetX: 5, targetY: 1 }
];

export default function Activity6() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  // Helper to convert to 0-indexed grid for rendering
  const getGridIndex = (x, y) => {
    // x is 1-5 (left to right)
    // y is 1-5 (bottom to top), but css grid rows go top to bottom
    const gridRow = GRID_SIZE - y;
    const gridCol = x - 1;
    return gridRow * GRID_SIZE + gridCol;
  };

  const movePlayer = (dx, dy) => {
    if (feedback?.type === 'success' || isFinished) return;

    setPlayerPos(prev => {
      const newX = Math.max(1, Math.min(GRID_SIZE, prev.x + dx));
      const newY = Math.max(1, Math.min(GRID_SIZE, prev.y + dy));
      return { x: newX, y: newY };
    });
  };

  useEffect(() => {
    if (playerPos.x === levelData?.targetX && playerPos.y === levelData?.targetY) {
      setFeedback({ type: 'success', msg: 'Target Reached!' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setPlayerPos({ x: 1, y: 1 }); // reset
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    }
  }, [playerPos, levelData, currentLevel, markComplete]);

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Navigator Extraordinaire! 🎉</h2>
            <p>You mastered the X,Y coordinate system.</p>
          </div>
        ) : (
          <>
            <div className={styles.missionPanel}>
              <div className={styles.targetCard}>
                <div className={styles.targetTitle}>Target Coordinates</div>
                <div className={styles.targetCoords}>
                  X: {levelData.targetX} , Y: {levelData.targetY}
                </div>
              </div>

              <div className={styles.controls}>
                <div className={styles.controlGroup}>
                  <h4>X (Left/Right)</h4>
                  <div className={styles.btnRow}>
                    <button className={styles.btn} onClick={() => movePlayer(-1, 0)} disabled={playerPos.x <= 1}>-</button>
                    <button className={styles.btn} onClick={() => movePlayer(1, 0)} disabled={playerPos.x >= GRID_SIZE}>+</button>
                  </div>
                </div>

                <div className={styles.controlGroup}>
                  <h4>Y (Up/Down)</h4>
                  <div className={styles.btnRow}>
                    <button className={styles.btn} onClick={() => movePlayer(0, -1)} disabled={playerPos.y <= 1}>-</button>
                    <button className={styles.btn} onClick={() => movePlayer(0, 1)} disabled={playerPos.y >= GRID_SIZE}>+</button>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.gridWrapper}>
              <div className={styles.gridContainer}>
                
                {/* Y Axis Labels */}
                <div className={styles.yAxis}>
                  {[1, 2, 3, 4, 5].map(n => <div key={n}>{n}</div>)}
                </div>

                {/* X Axis Labels */}
                <div className={styles.xAxis}>
                  {[1, 2, 3, 4, 5].map(n => <div key={n}>{n}</div>)}
                </div>

                {/* Grid */}
                <div className={styles.grid}>
                  {Array(GRID_SIZE * GRID_SIZE).fill(0).map((_, i) => {
                    const isTarget = i === getGridIndex(levelData.targetX, levelData.targetY);
                    return (
                      <div key={i} className={`${styles.cell} ${isTarget ? styles.targetCell : ''}`}>
                        {isTarget && '⭐'}
                      </div>
                    );
                  })}
                  
                  {/* Player Character */}
                  <div 
                    className={styles.character}
                    style={{
                      left: `calc((var(--player-x) - 1) * (var(--cell-size) + var(--grid-gap)))`,
                      bottom: `calc((var(--player-y) - 1) * (var(--cell-size) + var(--grid-gap)))`,
                      '--player-x': playerPos.x,
                      '--player-y': playerPos.y,
                    }}
                  >
                    🤖
                  </div>
                </div>
              </div>
            </div>

            {feedback && (
              <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                {feedback.msg}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}
