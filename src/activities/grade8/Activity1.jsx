import React, { useState } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

// Target smiley face coordinates (1 = white, 0 = black)
const TARGET_GRID = [
  [0, 0, 0, 0, 0, 0, 0, 0], // Row 0
  [0, 0, 0, 0, 0, 0, 0, 0], // Row 1
  [0, 0, 1, 0, 0, 1, 0, 0], // Row 2 (Eyes at 2,2 and 2,5)
  [0, 0, 0, 0, 0, 0, 0, 0], // Row 3
  [0, 0, 0, 0, 0, 0, 0, 0], // Row 4
  [0, 1, 0, 0, 0, 0, 1, 0], // Row 5 (Mouth corners at 5,1 and 5,6)
  [0, 0, 1, 1, 1, 1, 0, 0], // Row 6 (Mouth bottom at 6,2 to 6,5)
  [0, 0, 0, 0, 0, 0, 0, 0]  // Row 7
];

export default function Activity1() {
  // Start with some values already correct, but the eyes and mouth elements are 0/blank
  const [grid, setGrid] = useState([
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0], // Left eye (2,2) and Right eye (2,5) missing
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0], // Mouth corners (5,1), (5,6) missing
    [0, 0, 0, 0, 0, 0, 0, 0], // Mouth bottom (6,2 to 6,5) missing
    [0, 0, 0, 0, 0, 0, 0, 0]
  ]);

  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const togglePixel = (row, col) => {
    if (completed) return;
    const newGrid = grid.map((r, rIdx) =>
      r.map((c, cIdx) => {
        if (rIdx === row && cIdx === col) {
          return c === 1 ? 0 : 1;
        }
        return c;
      })
    );
    setGrid(newGrid);
  };

  const verifyMatrix = () => {
    let matches = true;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (grid[r][c] !== TARGET_GRID[r][c]) {
          matches = false;
          break;
        }
      }
    }

    if (matches) {
      setFeedback('🎉 Awesome! You successfully modeled the digital grid representation. The computer sees this binary matrix of 0s and 1s as a smiley face!');
      setCompleted(true);
    } else {
      setFeedback('❌ The shape doesn\'t match the target smiley face yet. Try toggling pixels at Row 2 (Columns 2 & 5) and the mouth coordinates at Rows 5 and 6!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setGrid([
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0]
    ]);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Pixel Board */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎨 Pixel Art Canvas</h2>
          <p className={styles.panelSubtitle}>Click the grid cells below to draw a smiley face. The computer reads white cells as <strong>1</strong> and black cells as <strong>0</strong>:</p>

          <div className={styles.canvasContainer}>
            <div className={styles.pixelGrid}>
              {grid.map((row, rIdx) =>
                row.map((val, cIdx) => (
                  <button
                    key={`${rIdx}-${cIdx}`}
                    onClick={() => togglePixel(rIdx, cIdx)}
                    className={`${styles.pixelCell} ${val === 1 ? styles.pixelActive : ''}`}
                    disabled={completed}
                    title={`Row ${rIdx}, Col ${cIdx}`}
                  >
                    <span className={styles.cellCoordinate}>{rIdx},{cIdx}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: Computer Matrix View */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔢 Computer Matrix View (Binary)</h2>
          <p className={styles.panelSubtitle}>Here is the exact 2D numerical array representation the computer processes:</p>

          <div className={styles.matrixContainer}>
            <table className={styles.matrixTable}>
              <tbody>
                {grid.map((row, rIdx) => (
                  <tr key={rIdx}>
                    <td className={styles.rowLabel}>Row {rIdx}</td>
                    {row.map((val, cIdx) => (
                      <td
                        key={cIdx}
                        className={`${styles.matrixCell} ${val === 1 ? styles.matrixCellActive : ''}`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyMatrix}>
                🔬 Verify Matrix Representation
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Canvas 🔄
              </button>
            )}
          </div>
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            An image is not a single entity to a computer. Instead, it is divided into a 2D grid of **pixels (picture elements)**.
            In binary (black & white) images, each pixel is just a single bit: **0** for off (black) and **1** for on (white).
            Computer vision algorithms analyze patterns in these number arrays to detect edges, shapes, and complex patterns!
          </p>
        </div>
      </footer>
    </div>
  );
}
