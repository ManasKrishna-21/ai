import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const LEVELS = [
  {
    goal: "Draw a square.",
    code: [
      "Move Forward 10 steps",
      "Turn Right 90 degrees",
      "Move Forward 10 steps",
      "Turn Right 45 degrees", // BUG: Should be 90
      "Move Forward 10 steps",
      "Turn Right 90 degrees",
      "Move Forward 10 steps"
    ],
    bugIndex: 3
  },
  {
    goal: "Make a PB&J Sandwich.",
    code: [
      "Get two slices of bread",
      "Spread Peanut Butter on one slice",
      "Put the bread together", // BUG: Put it together before jelly!
      "Spread Jelly on the other slice",
      "Eat the sandwich"
    ],
    bugIndex: 2
  },
  {
    goal: "Brush your teeth.",
    code: [
      "Put toothpaste on the brush",
      "Put the brush in your mouth",
      "Brush up and down",
      "Spit into the sink",
      "Turn off the water",
      "Turn on the water" // BUG: Turning it on at the end instead of the beginning
    ],
    bugIndex: 5
  }
];

export default function Activity3() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [clickedLine, setClickedLine] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleLineClick = (index) => {
    if (feedback?.type === 'success' || isFinished) return;
    
    setClickedLine(index);

    if (index === levelData.bugIndex) {
      setFeedback({ type: 'success', msg: 'Bug squashed! You found the logical error.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setClickedLine(null);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else {
      setFeedback({ type: 'error', msg: 'That line looks okay. Keep searching for the bug!' });
      
      setTimeout(() => {
        setClickedLine(null);
        setFeedback(null);
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Chief Debugger! 🎉</h2>
            <p>You found all the bugs and fixed the code.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div className={styles.levelIndicator}>
          Level {currentLevel + 1} of {LEVELS.length}
        </div>

        <div className={styles.goalCard}>
          <div className={styles.goalTitle}>Goal</div>
          <div className={styles.goalText}>{levelData.goal}</div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Click the line of code that contains the bug.</p>
        </div>

        <div className={styles.codeArea}>
          {levelData.code.map((line, index) => {
            const isClicked = clickedLine === index;
            const isCorrect = isClicked && index === levelData.bugIndex;
            const isWrong = isClicked && index !== levelData.bugIndex;
            
            let lineClass = styles.codeLine;
            if (isCorrect) lineClass += ` ${styles.correct}`;
            if (isWrong) lineClass += ` ${styles.wrong}`;

            return (
              <div 
                key={index} 
                className={lineClass}
                onClick={() => handleLineClick(index)}
              >
                <span className={styles.lineNum}>{index + 1}</span>
                {line}
              </div>
            );
          })}
        </div>

        {feedback ? (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        ) : (
          <div className={styles.feedback} />
        )}

      </div>
    </div>
  );
}
