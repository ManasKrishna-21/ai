import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

const QUESTIONS = [
  {
    id: 1,
    question: "1. What does the Diamond shape represent in a standard flowchart?",
    options: [
      "A start or end point of the flowchart.",
      "An action process step (like saving data).",
      "A decision point that asks a Yes/No question and splits the path."
    ],
    correctIdx: 2
  },
  {
    id: 2,
    question: "2. If a shift cipher uses key +3, what does the letter 'A' encrypt to?",
    options: [
      "D",
      "C",
      "B"
    ],
    correctIdx: 0
  },
  {
    id: 3,
    question: "3. What is the primary purpose of defining a function in blockly coding?",
    options: [
      "To change the background design or color of the canvas.",
      "To group a set of block instructions so they can be reused without rewriting.",
      "To delete unwanted sprites from the workspace."
    ],
    correctIdx: 1
  }
];

export default function Activity15() {
  const { markComplete } = useProgress(config.id);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = QUESTIONS[currentIdx];

  const handleSelectOption = (idx) => {
    setSelectedOpt(idx);
    setFeedback(null);
  };

  const handleNext = () => {
    if (selectedOpt === null) {
      setFeedback({ type: 'error', msg: 'Please select an option first!' });
      return;
    }

    if (selectedOpt === currentQ.correctIdx) {
      setFeedback({ type: 'success', msg: 'Correct! Excellent logical reasoning.' });
      
      setTimeout(() => {
        if (currentIdx < QUESTIONS.length - 1) {
          setCurrentIdx(prev => prev + 1);
          setSelectedOpt(null);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Incorrect! Think carefully about the flowcharts and ciphers we built.' });
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Grade 4 Challenge Completed! 🎉</h2>
            <p>Congratulations! You passed the Grade 4 final review assessment.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Question {currentIdx + 1} of {QUESTIONS.length}</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.questionCard}>
          <div className={styles.questionText}>{currentQ.question}</div>

          <div className={styles.optionsList}>
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                className={`${styles.optionButton} ${selectedOpt === idx ? styles.selected : ''}`}
                onClick={() => handleSelectOption(idx)}
              >
                {opt}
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
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleNext}>
            {currentIdx === QUESTIONS.length - 1 ? 'Finish Challenge' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
}
