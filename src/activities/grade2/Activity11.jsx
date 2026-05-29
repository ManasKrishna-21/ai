import React, { useState, useRef } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

const FRAMES = [
  { id: 'f1', icon: '🚶' },
  { id: 'f2', icon: '🏃' },
  { id: 'f3', icon: '🤸' }
];

export default function Activity11() {
  const { markComplete } = useProgress(config.id);
  
  const [sequence, setSequence] = useState([]);
  const [draggedFrame, setDraggedFrame] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState('🧍');
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const loopRef = useRef(null);

  const handleDragStart = (e, frame) => {
    if (isRunning) return;
    setDraggedFrame(frame);
    e.dataTransfer.setData('frameId', frame.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isRunning) setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    if (draggedFrame && sequence.length < 5) {
      setSequence([...sequence, draggedFrame]);
    }
    setDraggedFrame(null);
  };

  const removeFrame = (index) => {
    if (isRunning) return;
    const newSeq = [...sequence];
    newSeq.splice(index, 1);
    setSequence(newSeq);
    setFeedback(null);
  };

  const handlePlay = () => {
    if (isRunning || sequence.length === 0) return;
    
    setIsRunning(true);
    setFeedback(null);

    let frameIndex = 0;
    let loops = 0;
    const maxLoops = 3; // run the sequence 3 times to simulate "forever" loop in UI

    loopRef.current = setInterval(() => {
      setCurrentFrameDisplay(sequence[frameIndex].icon);
      
      frameIndex++;
      if (frameIndex >= sequence.length) {
        frameIndex = 0;
        loops++;
        if (loops >= maxLoops) {
          clearInterval(loopRef.current);
          evaluateSequence();
        }
      }
    }, 300); // 300ms per frame
  };

  const evaluateSequence = () => {
    setIsRunning(false);
    setCurrentFrameDisplay('🧍');

    // Win condition: Must have at least 2 distinct frames for an animation.
    // A classic run cycle might be Walk -> Run -> Walk -> Run.
    if (sequence.length >= 2) {
      const isVaried = sequence.some(f => f.id !== sequence[0].id);
      
      if (isVaried) {
        setFeedback({ type: 'success', msg: '🎉 Great job! The loop brought the animation to life.' });
        setIsFinished(true);
        markComplete();
      } else {
        setFeedback({ type: 'error', msg: 'An animation needs changing frames. Try adding different ones!' });
      }
    } else {
      setFeedback({ type: 'error', msg: 'You need more frames to make a loop look like an animation.' });
    }
  };

  const handleReset = () => {
    if (isRunning) return;
    setSequence([]);
    setFeedback(null);
    setCurrentFrameDisplay('🧍');
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Master Animator! 🎉</h2>
            <p>You used sequencing and loops to create a moving sprite.</p>
          </div>
        ) : (
          <>
            <div className={styles.editorArea}>
              
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ margin: 0, color: 'var(--text-secondary)' }}>Animation Frames</h4>
              </div>
              
              <div className={styles.framesPool}>
                {FRAMES.map(frame => (
                  <div
                    key={frame.id}
                    className={`${styles.frameBtn} ${draggedFrame?.id === frame.id ? styles.dragging : ''}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, frame)}
                  >
                    {frame.icon}
                  </div>
                ))}
              </div>

              <div className={styles.loopBlock}>
                <div className={styles.loopHeader}>
                  🔁 Repeat Forever Loop
                </div>
                <div 
                  className={`${styles.sequenceZone} ${dragOver ? styles.dragOver : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {sequence.length === 0 && <span style={{ opacity: 0.5 }}>Drop frames here...</span>}
                  {sequence.map((frame, i) => (
                    <div key={i} className={styles.slottedFrame} onClick={() => removeFrame(i)}>
                      {frame.icon}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div className={styles.previewArea}>
              <h3 style={{ margin: 0 }}>Preview</h3>
              
              <div className={styles.screen}>
                <div className={styles.sprite} style={{ transform: isRunning ? 'translateX(0)' : 'translateX(0)' }}>
                  {currentFrameDisplay}
                </div>
              </div>

              <div className={styles.controls}>
                <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset} disabled={isRunning}>Clear</button>
                <button className={`${styles.btn} ${styles.btnPlay}`} onClick={handlePlay} disabled={isRunning || sequence.length === 0}>
                  Play Animation
                </button>
              </div>

              {feedback && (
                <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                  {feedback.msg}
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
