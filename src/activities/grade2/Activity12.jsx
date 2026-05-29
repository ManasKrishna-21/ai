import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity12.config.json';
import styles from './Activity12.module.css';

const LEVELS = [
  {
    vars: { SCORE: 10 },
    equation: [
      { type: 'var', val: 'SCORE' },
      { type: 'op', val: '+' },
      { type: 'num', val: 5 }
    ],
    answer: 15
  },
  {
    vars: { HEALTH: 20 },
    equation: [
      { type: 'var', val: 'HEALTH' },
      { type: 'op', val: '-' },
      { type: 'num', val: 5 }
    ],
    answer: 15
  },
  {
    vars: { APPLES: 4, BANANAS: 3 },
    equation: [
      { type: 'var', val: 'APPLES' },
      { type: 'op', val: '+' },
      { type: 'var', val: 'BANANAS' }
    ],
    answer: 7
  },
  {
    vars: { LEVEL: 2 },
    equation: [
      { type: 'var', val: 'LEVEL' },
      { type: 'op', val: '+' },
      { type: 'var', val: 'LEVEL' },
      { type: 'op', val: '+' },
      { type: 'num', val: 1 }
    ],
    answer: 5
  },
  {
    vars: { GOLD: 12, COST: 10 },
    equation: [
      { type: 'var', val: 'GOLD' },
      { type: 'op', val: '-' },
      { type: 'var', val: 'COST' }
    ],
    answer: 2
  }
];

export default function Activity12() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [inputStr, setInputStr] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleKeyClick = (val) => {
    if (feedback?.type === 'success' || isFinished) return;
    
    if (val === 'DEL') {
      setInputStr(prev => prev.slice(0, -1));
    } else if (val === 'ENTER') {
      checkAnswer();
    } else {
      if (inputStr.length < 3) {
        setInputStr(prev => prev + val);
      }
    }
  };

  const checkAnswer = () => {
    if (inputStr === '') return;
    
    const num = parseInt(inputStr, 10);
    if (num === levelData.answer) {
      setFeedback({ type: 'success', msg: 'Correct! You calculated the variables perfectly.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setInputStr('');
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Not quite. Substitute the numbers and try again.' });
      setTimeout(() => {
        setFeedback(null);
        setInputStr('');
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Math Variable Wizard! 🎉</h2>
            <p>You learned how code uses variables to do math.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3>Math Variables</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Look at the variable values, then solve the equation.</p>
        <p style={{ fontWeight: 'bold' }}>Level {currentLevel + 1} of {LEVELS.length}</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.variablesDisplay}>
          {Object.entries(levelData.vars).map(([name, val]) => (
            <div key={name} className={styles.varBox}>
              <span className={styles.varName}>{name}</span>
              <span className={styles.varValue}>{val}</span>
            </div>
          ))}
        </div>

        <div className={styles.equationArea}>
          {levelData.equation.map((item, i) => {
            if (item.type === 'var') {
              return <span key={i} style={{ color: 'var(--text-primary)' }}>{item.val}</span>;
            } else if (item.type === 'op') {
              return <span key={i} className={styles.operator}>{item.val}</span>;
            } else {
              return <span key={i} style={{ color: 'var(--accent-primary)' }}>{item.val}</span>;
            }
          })}
          <span className={styles.operator}>=</span>
          <div className={styles.answerBox}>
            {inputStr}
          </div>
        </div>

        {feedback ? (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        ) : (
          <div className={styles.feedback} />
        )}

        <div className={styles.keypad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'DEL', 0, 'ENTER'].map(key => (
            <button
              key={key}
              className={styles.keyBtn}
              onClick={() => handleKeyClick(key)}
              style={key === 'ENTER' ? { background: 'var(--accent-primary)', color: 'white' } : {}}
            >
              {key === 'DEL' ? '⌫' : key === 'ENTER' ? '↵' : key}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
