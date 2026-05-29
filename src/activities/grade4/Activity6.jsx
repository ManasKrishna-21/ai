import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

const BLOCKS = [
  { id: 'b1', text: 'When Green Flag Clicked 🟢', type: 'greenFlag' },
  { id: 'b2', text: 'Broadcast "Say Hello" 📢', type: 'broadcast' },
  { id: 'b3', text: 'When I Receive "Say Hello" 📩', type: 'receive' },
  { id: 'b4', text: 'Say "Hello! 🦊"', type: 'say' }
];

export default function Activity6() {
  const { markComplete } = useProgress(config.id);

  const [toolbox, setToolbox] = useState([...BLOCKS].sort(() => Math.random() - 0.5));
  const [scriptSender, setScriptSender] = useState([]);
  const [scriptReceiver, setScriptReceiver] = useState([]);
  
  const [draggedBlock, setDraggedBlock] = useState(null); // { block, source }
  const [dragOverBox, setDragOverBox] = useState(null); // 'sender', 'receiver', 'toolbox'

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
    if (source === 'sender') setScriptSender(prev => prev.filter(b => b.id !== block.id));
    if (source === 'receiver') setScriptReceiver(prev => prev.filter(b => b.id !== block.id));

    // Add to target
    if (boxId === 'toolbox') setToolbox(prev => [...prev, block]);
    if (boxId === 'sender') setScriptSender(prev => [...prev, block]);
    if (boxId === 'receiver') setScriptReceiver(prev => [...prev, block]);

    setDraggedBlock(null);
    setFeedback(null);
  };

  const handleVerify = () => {
    // Check script A: sender should have ['greenFlag', 'broadcast']
    // Check script B: receiver should have ['receive', 'say']
    const senderTypes = scriptSender.map(b => b.type);
    const receiverTypes = scriptReceiver.map(b => b.type);

    const isSenderCorrect = JSON.stringify(senderTypes) === JSON.stringify(['greenFlag', 'broadcast']);
    const isReceiverCorrect = JSON.stringify(receiverTypes) === JSON.stringify(['receive', 'say']);

    if (isSenderCorrect && isReceiverCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Brilliant! The sender broadcasted the message and the receiver responded successfully!' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'The scripts do not align. The green flag should trigger the broadcast, and the receiver block should listen to trigger the speech!' 
      });
    }
  };

  const handleReset = () => {
    setToolbox([...BLOCKS].sort(() => Math.random() - 0.5));
    setScriptSender([]);
    setScriptReceiver([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Event Broadcaster! 🎉</h2>
            <p>You built an event-driven broadcast trigger between Scratch sprites.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Drag blocks to program Script A (Sender) and Script B (Receiver).</p>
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
            className={`${styles.scriptBox} ${dragOverBox === 'sender' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'sender')}
            onDrop={() => handleDrop('sender')}
          >
            <div className={styles.scriptTitle}>Script A: Sender Sprite</div>
            {scriptSender.map(block => (
              <div 
                key={block.id} 
                className={`${styles.scratchBlock} ${styles[block.type]}`}
                draggable
                onDragStart={() => handleDragStart(block, 'sender')}
              >
                {block.text}
              </div>
            ))}
          </div>

          <div 
            className={`${styles.scriptBox} ${dragOverBox === 'receiver' ? styles.dragOver : ''}`}
            onDragOver={(e) => handleDragOver(e, 'receiver')}
            onDrop={() => handleDrop('receiver')}
          >
            <div className={styles.scriptTitle}>Script B: Receiver Sprite</div>
            {scriptReceiver.map(block => (
              <div 
                key={block.id} 
                className={`${styles.scratchBlock} ${styles[block.type]}`}
                draggable
                onDragStart={() => handleDragStart(block, 'receiver')}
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
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Run Script 🟢</button>
        </div>
      </div>
    </div>
  );
}
