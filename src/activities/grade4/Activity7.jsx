import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

const BLOCKS = [
  { id: 'b1', text: 'When Green Flag Clicked 🟢', type: 'greenFlag' },
  { id: 'b2', text: 'Set [Score] to 0 ⚙️', type: 'setScore' },
  { id: 'b3', text: 'When Sprite Clicked 👾', type: 'clickEvent' },
  { id: 'b4', text: 'Change [Score] by 1 ➕', type: 'changeScore' }
];

export default function Activity7() {
  const { markComplete } = useProgress(config.id);

  const [toolbox, setToolbox] = useState([...BLOCKS].sort(() => Math.random() - 0.5));
  const [scriptInit, setScriptInit] = useState([]);
  const [scriptScore, setScriptScore] = useState([]);
  
  const [draggedBlock, setDraggedBlock] = useState(null); // { block, source }
  const [dragOverBox, setDragOverBox] = useState(null); // 'init', 'score', 'toolbox'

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
    if (source === 'init') setScriptInit(prev => prev.filter(b => b.id !== block.id));
    if (source === 'score') setScriptScore(prev => prev.filter(b => b.id !== block.id));

    // Add to target
    if (boxId === 'toolbox') setToolbox(prev => [...prev, block]);
    if (boxId === 'init') setScriptInit(prev => [...prev, block]);
    if (boxId === 'score') setScriptScore(prev => [...prev, block]);

    setDraggedBlock(null);
    setFeedback(null);
  };

  const handleVerify = () => {
    const initTypes = scriptInit.map(b => b.type);
    const scoreTypes = scriptScore.map(b => b.type);

    const isInitCorrect = JSON.stringify(initTypes) === JSON.stringify(['greenFlag', 'setScore']);
    const isScoreCorrect = JSON.stringify(scoreTypes) === JSON.stringify(['clickEvent', 'changeScore']);

    if (isInitCorrect && isScoreCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! The game variables reset on startup and increase on sprite interaction.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Game loop is incorrect! Reset the scoreboard on Start, and increment it on Click.' 
      });
    }
  };

  const handleReset = () => {
    setToolbox([...BLOCKS].sort(() => Math.random() - 0.5));
    setScriptInit([]);
    setScriptScore([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Variable Master! 🎉</h2>
            <p>You created a fully functioning scoring variable tracking script.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Assemble the score handling logic for the game starting state and clicking action.</p>
      </div>

      <div className={styles.workspace}>
        {/* Left: Toolbox */}
        <div 
          className={styles.blocksColumn}
          onDragOver={(e) => handleDragOver(e, 'toolbox')}
          onDrop={() => handleDrop('toolbox')}
        >
          <div className={styles.columnTitle}>Blocks Palette</div>
          {toolbox.map(block => (
            <div 
              key={block.id} 
              className={`${styles.scratchBlock} ${styles[block.type]}`}
              draggable
              onDragStart={() => handleDragStart(block, 'toolbox')}
            >
              {block.text}
            </div>
          ))}
          {toolbox.length === 0 && <span style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>All blocks placed!</span>}
        </div>

        {/* Right: Script Editor */}
        <div className={styles.scriptEditor}>
          <div 
            className={`${styles.scriptBox} ${dragOverBox === 'init' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'init')}
            onDrop={() => handleDrop('init')}
          >
            <div className={styles.scriptTitle}>Initialization (Green Flag)</div>
            {scriptInit.map(block => (
              <div 
                key={block.id} 
                className={`${styles.scratchBlock} ${styles[block.type]}`}
                draggable
                onDragStart={() => handleDragStart(block, 'init')}
              >
                {block.text}
              </div>
            ))}
          </div>

          <div 
            className={`${styles.scriptBox} ${dragOverBox === 'score' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'score')}
            onDrop={() => handleDrop('score')}
          >
            <div className={styles.scriptTitle}>Target Click Event Handler</div>
            {scriptScore.map(block => (
              <div 
                key={block.id} 
                className={`${styles.scratchBlock} ${styles[block.type]}`}
                draggable
                onDragStart={() => handleDragStart(block, 'score')}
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
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Run Game 🟢</button>
        </div>
      </div>
    </div>
  );
}
