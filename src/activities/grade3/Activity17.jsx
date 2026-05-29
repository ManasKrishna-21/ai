import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

const ROUNDS = [
  {
    sequence: [2, 4, 6, 8],
    options: [9, 10, 12, 14],
    correctAnswer: 10,
    rule: "Add 2 each time"
  },
  {
    sequence: [5, 10, 15, 20],
    options: [22, 25, 30, 35],
    correctAnswer: 25,
    rule: "Add 5 each time"
  },
  {
    sequence: [10, 9, 8, 7],
    options: [4, 5, 6, 8],
    correctAnswer: 6,
    rule: "Subtract 1 each time"
  }
];

export default function Activity17() {
  const { markComplete } = useProgress(config.id);

  const [currentRound, setCurrentRound] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const roundData = ROUNDS[currentRound];

  const handleSelectOption = (val) => {
    setSelectedAnswer(val);
    setFeedback(null);
  };

  const handleVerify = () => {
    if (selectedAnswer === null) {
      setFeedback({ type: 'error', msg: 'Please select a number first!' });
      return;
    }

    if (selectedAnswer === roundData.correctAnswer) {
      setFeedback({ 
        type: 'success', 
        msg: `🎉 Correct! The regression model successfully predicted the trend (${roundData.rule}).` 
      });
      setTimeout(() => {
        if (currentRound < ROUNDS.length - 1) {
          setCurrentRound(prev => prev + 1);
          setSelectedAnswer(null);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Incorrect prediction. The predicted value does not match the trend line!' 
      });
    }
  };

  const handleReset = () => {
    setSelectedAnswer(null);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Trend Prediction Complete! 🎉</h2>
            <p>You trained the regression AI to forecast the next numerical value perfectly.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Identify the mathematical sequence trend to forecast the next value.</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.graphContainer}>
          <div className={styles.sequenceRow}>
            {roundData.sequence.map((num, idx) => (
              <div key={idx} className={styles.sequenceNode}>
                {num}
              </div>
            ))}
            <div className={`${styles.sequenceNode} ${styles.target}`}>
              {selectedAnswer !== null ? selectedAnswer : '?'}
            </div>
          </div>

          <div className={styles.optionsRow}>
            {roundData.options.map((val, idx) => (
              <button
                key={idx}
                className={`${styles.optionButton} ${selectedAnswer === val ? styles.selected : ''}`}
                onClick={() => handleSelectOption(val)}
              >
                {val}
              </button>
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
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleVerify}>Predict next!</button>
        </div>
      </div>
    </div>
  );
}
