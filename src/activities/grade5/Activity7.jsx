import React, { useState, useEffect, useRef } from 'react';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

const GEOMETRIES = {
  square: { name: 'Square', sides: 4, angle: 90 },
  triangle: { name: 'Triangle', sides: 3, angle: 120 },
  hexagon: { name: 'Hexagon', sides: 6, angle: 60 }
};

export default function Activity7() {
  const [selectedShape, setSelectedShape] = useState('square');
  const [useSpiral, setUseSpiral] = useState(false);
  const [placedBlocks, setPlacedBlocks] = useState([]); // Hat and Pen blocks
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [drawing, setDrawing] = useState(false);

  const canvasRef = useRef(null);

  const toggleBlock = (blockId) => {
    if (placedBlocks.includes(blockId)) {
      setPlacedBlocks(placedBlocks.filter(b => b !== blockId));
    } else {
      setPlacedBlocks([...placedBlocks, blockId]);
    }
  };

  const drawShape = async () => {
    // Validate blocks
    const hasErase = placedBlocks.includes('erase');
    const hasPenDown = placedBlocks.includes('pendown');
    const hasRepeat = placedBlocks.includes('repeat');
    const hasMove = placedBlocks.includes('move');
    const hasTurn = placedBlocks.includes('turn');

    if (!hasErase || !hasPenDown) {
      setFeedback('⚠️ Make sure you add "erase all" and "pen down" to start drawing!');
      return;
    }

    if (!hasRepeat || !hasMove || !hasTurn) {
      setFeedback('⚠️ You need the repeat loop containing "move" and "turn" blocks!');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    setDrawing(true);
    setFeedback('🎨 Turtle is drawing on the Scratch Stage...');

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    const center = { x: canvas.width / 2, y: canvas.height / 2 };
    
    // Draw polygon helper
    const drawPolygon = (x, y, size, sides, startAngle, color) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      let cx = x;
      let cy = y;
      let currentAngle = startAngle;
      ctx.moveTo(cx, cy);

      for (let i = 0; i < sides; i++) {
        cx += Math.cos(currentAngle) * size;
        cy += Math.sin(currentAngle) * size;
        ctx.lineTo(cx, cy);
        currentAngle += (GEOMETRIES[selectedShape].angle * Math.PI) / 180;
      }
      ctx.stroke();
    };

    if (useSpiral) {
      // Nested Loop Spiral Art
      const numRepeats = 12;
      for (let i = 0; i < numRepeats; i++) {
        const angleOffset = (i * 30 * Math.PI) / 180;
        const color = `hsl(${(i * 360) / numRepeats}, 90%, 60%)`;
        drawPolygon(center.x - 30, center.y - 30, 60, GEOMETRIES[selectedShape].sides, angleOffset, color);
        await new Promise(r => setTimeout(r, 200));
      }
      setCompleted(true);
      setFeedback('🎉 Gorgeous! Your nested loops created a stunning spiral pattern!');
    } else {
      // Single polygon
      drawPolygon(center.x - 40, center.y - 40, 80, GEOMETRIES[selectedShape].sides, 0, '#06b6d4');
      setCompleted(true);
      setFeedback(`🎉 Nice! You drew a perfect ${GEOMETRIES[selectedShape].name}. Now try ticking "Create Spiral Art" to unlock outer loop creation!`);
    }

    setDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setCompleted(false);
    setFeedback('Canvas cleared.');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎨 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Scratch Block Palette */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧰 Pen & Loop Blocks</h2>
          <p className={styles.panelSubtitle}>Assemble these blocks to control the drawing turtle.</p>

          <div className={styles.blocksList}>
            <button
              className={`${styles.block} ${placedBlocks.includes('erase') ? styles.blockActive : ''}`}
              style={{ backgroundColor: '#ff6680' }}
              onClick={() => toggleBlock('erase')}
            >
              🧹 erase all
            </button>
            <button
              className={`${styles.block} ${placedBlocks.includes('pendown') ? styles.blockActive : ''}`}
              style={{ backgroundColor: '#ff6680' }}
              onClick={() => toggleBlock('pendown')}
            >
              ✏️ pen down
            </button>
            <button
              className={`${styles.block} ${placedBlocks.includes('repeat') ? styles.blockActive : ''}`}
              style={{ backgroundColor: '#ffab19' }}
              onClick={() => toggleBlock('repeat')}
            >
              🔄 repeat ({GEOMETRIES[selectedShape].sides}) times
            </button>
            <button
              className={`${styles.block} ${placedBlocks.includes('move') ? styles.blockActive : ''}`}
              style={{ backgroundColor: '#4c97ff' }}
              onClick={() => toggleBlock('move')}
            >
              ➡️ move 60 steps
            </button>
            <button
              className={`${styles.block} ${placedBlocks.includes('turn') ? styles.blockActive : ''}`}
              style={{ backgroundColor: '#4c97ff' }}
              onClick={() => toggleBlock('turn')}
            >
              ↪️ turn right ({GEOMETRIES[selectedShape].angle}) degrees
            </button>
          </div>
        </div>

        {/* Center: Control & Configuration */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Program Control</h2>
          <p className={styles.panelSubtitle}>Define the shape and rotation settings.</p>

          <div className={styles.formGroup}>
            <label>1. Choose Shape Geometry:</label>
            <select
              value={selectedShape}
              onChange={(e) => setSelectedShape(e.target.value)}
              className={styles.select}
              disabled={drawing}
            >
              <option value="square">Square (4 sides, 90°)</option>
              <option value="triangle">Triangle (3 sides, 120°)</option>
              <option value="hexagon">Hexagon (6 sides, 60°)</option>
            </select>
          </div>

          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={useSpiral}
                onChange={(e) => setUseSpiral(e.target.checked)}
                disabled={drawing}
              />
              Create Spiral Art (Nested Loops)
            </label>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnRun} onClick={drawShape} disabled={drawing}>
              {drawing ? 'Drawing...' : '🟩 Run Program'}
            </button>
            <button className={styles.btnReset} onClick={clearCanvas} disabled={drawing}>
              🗑️ Clear Canvas
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        {/* Right: Scratch Stage */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎬 Scratch Drawing Stage</h2>
          <p className={styles.panelSubtitle}>Watch the turtle render your loops in real time.</p>

          <div className={styles.stageContainer}>
            <canvas ref={canvasRef} width={280} height={200} className={styles.canvas} />
          </div>
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🏵️🔮</div>
            <h2>Geometric Artist!</h2>
            <p>You nested repeat loops and configured pen commands to draw algorithmic art!</p>
            <button className={styles.btnResetGame} onClick={() => { setCompleted(false); clearCanvas(); }}>
              Draw Another! 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Geometric algorithms** use code instructions to draw shapes based on sides and angles.
            By nesting loops (placing a loop inside another loop), you can repeat a shape while rotating slightly on each step, creating complex geometric and spiral patterns!
          </p>
        </div>
      </footer>
    </div>
  );
}
