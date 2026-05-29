import React, { useState, useRef, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';
import { X } from 'lucide-react';

const BASIC_COMMANDS = [
  { id: 'fwd', label: 'Move Forward' },
  { id: 'right', label: 'Turn Right 90°' },
  { id: 'left', label: 'Turn Left 90°' },
  { id: 'roof', label: 'Draw Roof' } // simplified for drawing the house
];

const CUSTOM_COMMANDS = [
  { id: 'draw_square', label: 'Draw Square()' }
];

export default function Activity9() {
  const { markComplete } = useProgress(config.id);
  
  const [funcBody, setFuncBody] = useState([]);
  const [progBody, setProgBody] = useState([]);
  
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);
  
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  
  const canvasRef = useRef(null);

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.setData('itemId', item.id);
  };

  const handleDragOver = (e, zone) => {
    e.preventDefault();
    setDragOverZone(zone);
  };

  const handleDrop = (e, zone) => {
    e.preventDefault();
    setDragOverZone(null);
    if (!draggedItem) return;

    if (zone === 'func' && !CUSTOM_COMMANDS.find(c => c.id === draggedItem.id)) {
      setFuncBody([...funcBody, draggedItem]);
    } else if (zone === 'prog') {
      setProgBody([...progBody, draggedItem]);
    }
    
    setDraggedItem(null);
  };

  const removeItem = (zone, index) => {
    if (isRunning) return;
    if (zone === 'func') {
      const newArr = [...funcBody];
      newArr.splice(index, 1);
      setFuncBody(newArr);
    } else {
      const newArr = [...progBody];
      newArr.splice(index, 1);
      setProgBody(newArr);
    }
  };

  const clearCanvas = (ctx, canvas) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const drawShape = async () => {
    if (isRunning) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    setIsRunning(true);
    setFeedback(null);
    clearCanvas(ctx, canvas);
    
    // Initial State for turtle
    let x = canvas.width / 2 - 50;
    let y = canvas.height / 2 + 50;
    let angle = 0; // facing right (0 degrees)
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = 'var(--text-primary)';
    ctx.lineWidth = 4;

    const executeCommand = async (cmdId) => {
      if (cmdId === 'fwd') {
        x += 100 * Math.cos(angle * Math.PI / 180);
        y += 100 * Math.sin(angle * Math.PI / 180);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (cmdId === 'right') {
        angle += 90;
      } else if (cmdId === 'left') {
        angle -= 90;
      } else if (cmdId === 'roof') {
        // Draw triangle roof
        x += 50 * Math.cos((angle - 45) * Math.PI / 180);
        y += 50 * Math.sin((angle - 45) * Math.PI / 180);
        ctx.lineTo(x, y);
        ctx.stroke();
        await new Promise(r => setTimeout(r, 200));
        x += 50 * Math.cos((angle + 45) * Math.PI / 180);
        y += 50 * Math.sin((angle + 45) * Math.PI / 180);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (cmdId === 'draw_square') {
        for (const fCmd of funcBody) {
          await executeCommand(fCmd.id);
          await new Promise(r => setTimeout(r, 200));
        }
      }
    };

    // Execute Main Program
    for (const pCmd of progBody) {
      await executeCommand(pCmd.id);
      await new Promise(r => setTimeout(r, 300));
    }

    setIsRunning(false);

    // Evaluate Win Condition:
    // A square function needs: fwd, right, fwd, right, fwd, right, fwd, right (or similar)
    // Actually, checking exact execution is complex, let's simplify check:
    // Function needs at least 4 fwds and 3 rights (or lefts)
    const fwdCount = funcBody.filter(c => c.id === 'fwd').length;
    const turnCount = funcBody.filter(c => c.id === 'right' || c.id === 'left').length;
    
    const hasSquareLogic = (fwdCount >= 4 && turnCount >= 3);
    const usesSquareInProg = progBody.find(c => c.id === 'draw_square');
    const usesRoofInProg = progBody.find(c => c.id === 'roof');

    if (hasSquareLogic && usesSquareInProg && usesRoofInProg) {
      setFeedback({ type: 'success', msg: '🎉 You built a house using a function!' });
      setIsFinished(true);
      markComplete();
    } else if (!hasSquareLogic && usesSquareInProg) {
      setFeedback({ type: 'error', msg: 'Your Draw Square() function is incomplete.' });
    } else {
      setFeedback({ type: 'error', msg: 'Use your Draw Square() function and the Draw Roof command to build the house.' });
    }
  };

  const handleReset = () => {
    if (isRunning) return;
    setFuncBody([]);
    setProgBody([]);
    setFeedback(null);
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      clearCanvas(ctx, canvasRef.current);
    }
  };

  // Adjust canvas size
  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.width = canvasRef.current.offsetWidth;
      canvasRef.current.height = canvasRef.current.offsetHeight;
    }
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Function Architect! 🎉</h2>
            <p>You created a reusable block of code and built a house.</p>
          </div>
        ) : (
          <>
            <div className={styles.codePanel}>
              
              <div className={styles.toolbox}>
                <span style={{ color: 'var(--text-secondary)', marginRight: 'auto', alignSelf: 'center' }}>Toolbox:</span>
                {[...BASIC_COMMANDS, ...CUSTOM_COMMANDS].map(cmd => (
                  <div
                    key={`tb-${cmd.id}`}
                    className={`${styles.block} ${styles.draggable} ${draggedItem?.id === cmd.id ? styles.dragging : ''}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, cmd)}
                  >
                    {cmd.label}
                  </div>
                ))}
              </div>

              {/* Function Definition */}
              <div className={styles.functionDef}>
                <div className={styles.funcHeader}>Define: Draw Square()</div>
                <div 
                  className={`${styles.dropZone} ${dragOverZone === 'func' ? styles.dragOver : ''}`}
                  onDragOver={(e) => handleDragOver(e, 'func')}
                  onDragLeave={() => setDragOverZone(null)}
                  onDrop={(e) => handleDrop(e, 'func')}
                >
                  {funcBody.length === 0 && <span style={{ opacity: 0.5 }}>Drop commands here...</span>}
                  {funcBody.map((cmd, i) => (
                    <div key={`fb-${i}`} className={styles.block}>
                      {cmd.label}
                      <button className={styles.removeBtn} onClick={() => removeItem('func', i)}><X size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Program */}
              <div className={styles.mainProgram}>
                <div className={styles.progHeader}>Main Program</div>
                <div 
                  className={`${styles.dropZone} ${dragOverZone === 'prog' ? styles.dragOver : ''}`}
                  onDragOver={(e) => handleDragOver(e, 'prog')}
                  onDragLeave={() => setDragOverZone(null)}
                  onDrop={(e) => handleDrop(e, 'prog')}
                >
                  {progBody.length === 0 && <span style={{ opacity: 0.5 }}>Drop commands here...</span>}
                  {progBody.map((cmd, i) => (
                    <div key={`pb-${i}`} className={styles.block}>
                      {cmd.label}
                      <button className={styles.removeBtn} onClick={() => removeItem('prog', i)}><X size={16} /></button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div className={styles.canvasPanel}>
              
              <div style={{ textAlign: 'center' }}>
                <h3>Drawing with Code</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Define a square, then build a house!</p>
              </div>

              <canvas ref={canvasRef} className={styles.canvas} />

              {feedback && (
                <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                  {feedback.msg}
                </div>
              )}

              <div className={styles.controls}>
                <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Reset</button>
                <button className={`${styles.btn} ${styles.btnRun}`} onClick={drawShape} disabled={isRunning}>Run Code</button>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
