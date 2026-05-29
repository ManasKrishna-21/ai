import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

const BLOCKS = [
  { id: 'b1', text: 'Define Function: [Draw Square] 🟩', type: 'defBlock' },
  { id: 'b2', text: 'Repeat 4 times: [Move, Turn] 🔁', type: 'actionBlock' },
  { id: 'b3', text: 'Call Function: [Draw Square] 📞', type: 'callBlock' }
];

export default function Activity9() {
  const { markComplete } = useProgress(config.id);

  const [toolbox, setToolbox] = useState([...BLOCKS].sort(() => Math.random() - 0.5));
  const [scriptDefinition, setScriptDefinition] = useState([]);
  const [scriptExecution, setScriptExecution] = useState([]);
  
  const [draggedBlock, setDraggedBlock] = useState(null); // { block, source }
  const [dragOverBox, setDragOverBox] = useState(null); // 'def', 'exec', 'toolbox'

  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (block, source) => {
    setDraggedBlock({ block, source });
  };

  const handleDragOver = (e, boxId) => {
    e.preventDefault();
    setDragOverBox(boxId);
  };

  const handleDrop = (boxId) => {
    setDragOverBox(null);
    if (!draggedBlock) return;

    const { block, source } = draggedBlock;

    // Remove from source
    if (source === 'toolbox') setToolbox(prev => prev.filter(b => b.id !== block.id));
    if (source === 'def') setScriptDefinition(prev => prev.filter(b => b.id !== block.id));
    if (source === 'exec') setScriptExecution(prev => prev.filter(b => b.id !== block.id));

    // Add to target
    if (boxId === 'toolbox') setToolbox(prev => [...prev, block]);
    if (boxId === 'def') setScriptDefinition(prev => [...prev, block]);
    if (boxId === 'exec') setScriptExecution(prev => [...prev, block]);

    setDraggedBlock(null);
    setFeedback(null);
  };

  const handleVerify = () => {
    const defTypes = scriptDefinition.map(b => b.type);
    const execTypes = scriptExecution.map(b => b.type);

    const isDefCorrect = JSON.stringify(defTypes) === JSON.stringify(['defBlock', 'actionBlock']);
    const isExecCorrect = JSON.stringify(execTypes) === JSON.stringify(['callBlock']);

    if (isDefCorrect && isExecCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Success! You defined a drawing function and called it correctly.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Function definition or invocation failed! Ensure the definition holds the drawing action, and you call it in startup execution.' 
      });
    }
  };

  const handleReset = () => {
    setToolbox([...BLOCKS].sort(() => Math.random() - 0.5));
    setScriptDefinition([]);
    setScriptExecution([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Blockly Function Master! 🎉</h2>
            <p>You modularized and reused block instructions successfully.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Define the function behavior, then call it under the main execution timeline.</p>
      </div>

      <div className={styles.workspace}>
        {/* Left: Toolbox */}
        <div 
          className={styles.blocksColumn}
          onDragOver={(e) => handleDragOver(e, 'toolbox')}
          onDrop={() => handleDrop('toolbox')}
        >
          <div className={styles.columnTitle}>Block Palette</div>
          {toolbox.map(block => (
            <div 
              key={block.id} 
              className={`${styles.blocklyBlock} ${styles[block.type]}`}
              draggable
              onDragStart={() => handleDragStart(block, 'toolbox')}
            >
              {block.text}
            </div>
          ))}
          {toolbox.length === 0 && <span style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>All blocks placed!</span>}
        </div>

        {/* Right: Blockly Workspace */}
        <div className={styles.scriptEditor}>
          <div 
            className={`${styles.scriptBox} ${dragOverBox === 'def' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'def')}
            onDrop={() => handleDrop('def')}
          >
            <div className={styles.scriptTitle}>Function Definition</div>
            {scriptDefinition.map(block => (
              <div 
                key={block.id} 
                className={`${styles.blocklyBlock} ${styles[block.type]}`}
                draggable
                onDragStart={() => handleDragStart(block, 'def')}
              >
                {block.text}
              </div>
            ))}
          </div>

          <div 
            className={`${styles.scriptBox} ${dragOverBox === 'exec' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'exec')}
            onDrop={() => handleDrop('exec')}
          >
            <div className={styles.scriptTitle}>Main Execution (Green Flag)</div>
            {scriptExecution.map(block => (
              <div 
                key={block.id} 
                className={`${styles.blocklyBlock} ${styles[block.type]}`}
                draggable
                onDragStart={() => handleDragStart(block, 'exec')}
              >
                {block.text}
              </div>
            ))}
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Run Blockly 🟢</button>
        </div>
      </div>
    </div>
  );
}
