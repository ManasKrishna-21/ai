import React, { useState, useEffect, useCallback } from 'react';
import { Play, RotateCcw, Trash2 } from 'lucide-react';
import { useAppContext } from '../../shared/context/AppContext';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

const GRID_SIZE = 4;
const START_POS = { x: 0, y: 0 };
const TARGET_POS = { x: 3, y: 3 };

const AVAILABLE_BLOCKS = [
  { id: 'right', type: 'right', icon: '➡️', label: 'Right' },
  { id: 'left', type: 'left', icon: '⬅️', label: 'Left' },
  { id: 'down', type: 'down', icon: '⬇️', label: 'Down' },
  { id: 'up', type: 'up', icon: '⬆️', label: 'Up' }
];

export default function Activity2() {
  const { dispatch } = useAppContext();
  const { markComplete } = useProgress(config.id);
  
  const [sequence, setSequence] = useState([]);
  const [characterPos, setCharacterPos] = useState(START_POS);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', msg: string }
  const [isDragOver, setIsDragOver] = useState(false);

  // Drag and Drop Handlers
  const handleDragStart = (e, blockType) => {
    e.dataTransfer.setData('blockType', blockType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    // Don't allow drops while running
    if (isRunning) return;

    const blockType = e.dataTransfer.getData('blockType');
    if (blockType) {
      setSequence(prev => [...prev, { id: `${blockType}-${Date.now()}`, type: blockType }]);
      setStatus(null); // Clear errors when editing
    }
  };

  const removeBlock = (index) => {
    if (isRunning) return;
    setSequence(prev => prev.filter((_, i) => i !== index));
    setStatus(null);
  };

  const clearSequence = () => {
    if (isRunning) return;
    setSequence([]);
    setCharacterPos(START_POS);
    setStatus(null);
  };

  // Execution Engine
  const runSequence = useCallback(async () => {
    if (sequence.length === 0 || isRunning) return;
    
    setIsRunning(true);
    setStatus(null);
    setCharacterPos(START_POS); // Reset before run
    
    let currentPos = { ...START_POS };
    let success = false;

    // We use a simple delay to animate the steps
    for (let i = 0; i < sequence.length; i++) {
      const block = sequence[i];
      
      // Wait 500ms between steps
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const nextPos = { ...currentPos };
      
      if (block.type === 'right') nextPos.x += 1;
      if (block.type === 'left') nextPos.x -= 1;
      if (block.type === 'down') nextPos.y += 1;
      if (block.type === 'up') nextPos.y -= 1;
      
      // Check boundaries
      if (nextPos.x >= 0 && nextPos.x < GRID_SIZE && nextPos.y >= 0 && nextPos.y < GRID_SIZE) {
        currentPos = nextPos;
        setCharacterPos(currentPos);
      } else {
        // Hit a wall
        setStatus({ type: 'error', msg: 'Oops! The character bumped into the wall!' });
        setIsRunning(false);
        return;
      }
    }
    
    // Check if target reached
    await new Promise(resolve => setTimeout(resolve, 500)); // Wait before final check
    
    if (currentPos.x === TARGET_POS.x && currentPos.y === TARGET_POS.y) {
      success = true;
      setStatus({ type: 'success', msg: '🎉 You reached the target! Great sequencing!' });
      markComplete();
    } else {
      setStatus({ type: 'error', msg: "Didn't quite reach the target. Try adding more blocks!" });
    }
    
    setIsRunning(false);
  }, [sequence, isRunning, markComplete]);

  // Render Grid
  const renderGrid = () => {
    const cells = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const isStart = x === START_POS.x && y === START_POS.y;
        const isTarget = x === TARGET_POS.x && y === TARGET_POS.y;
        const hasCharacter = x === characterPos.x && y === characterPos.y;
        
        cells.push(
          <div key={`${x}-${y}`} className={`${styles.cell} ${isTarget ? styles.target : ''}`}>
            {isTarget && !hasCharacter && <span style={{ opacity: 0.5 }}>🏠</span>}
            {hasCharacter && <div className={styles.character}>🐱</div>}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {/* Left Side: Simulation Grid */}
        <div className={styles.gridContainer}>
          <h3>Game Board</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            Program the cat 🐱 to reach the house 🏠.
          </p>
          <div className={styles.grid}>
            {renderGrid()}
          </div>
          
          {status && (
            <div className={`${styles.statusMessage} ${styles[status.type]}`}>
              {status.msg}
            </div>
          )}
        </div>

        {/* Right Side: Programming Workspace */}
        <div className={styles.programmingArea}>
          <div>
            <h3>1. Available Blocks</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Drag these blocks down to create a program.
            </p>
            <div className={styles.availableBlocks}>
              {AVAILABLE_BLOCKS.map(block => (
                <div
                  key={block.id}
                  className={`${styles.block} ${styles[block.type]}`}
                  draggable={!isRunning}
                  onDragStart={(e) => handleDragStart(e, block.type)}
                  title={block.label}
                >
                  {block.icon}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3>2. Your Program (Sequence)</h3>
            <div 
              className={`${styles.sequenceArea} ${isDragOver ? styles.dragOver : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {sequence.length === 0 && (
                <span style={{ color: 'var(--text-secondary)', alignSelf: 'center', margin: 'auto' }}>
                  Drop blocks here...
                </span>
              )}
              
              {sequence.map((block, index) => {
                const blockDef = AVAILABLE_BLOCKS.find(b => b.type === block.type);
                return (
                  <div key={block.id} className={styles.sequenceBlock}>
                    <div className={`${styles.block} ${styles[block.type]}`}>
                      {blockDef?.icon}
                    </div>
                    {!isRunning && (
                      <button 
                        className={styles.removeBtn}
                        onClick={() => removeBlock(index)}
                        title="Remove block"
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className={styles.controls}>
              <button 
                className={`${styles.btn} ${styles.btnClear}`} 
                onClick={clearSequence}
                disabled={isRunning || sequence.length === 0}
              >
                <Trash2 size={16} /> Clear
              </button>
              <button 
                className={`${styles.btn} ${styles.btnRun}`} 
                onClick={runSequence}
                disabled={isRunning || sequence.length === 0}
              >
                <Play size={16} /> Run Program
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
