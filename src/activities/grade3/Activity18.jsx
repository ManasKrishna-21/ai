import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity18.config.json';
import styles from './Activity18.module.css';

const QUESTIONS = [
  {
    id: 1,
    question: "1. What is training data?",
    options: [
      "Examples used to teach the AI brain how to learn patterns.",
      "A set of computer program files on a USB drive.",
      "The charging power supply of a smart laptop."
    ],
    correctIdx: 0
  },
  {
    id: 2,
    question: "2. How does a voice assistant understand your commands?",
    options: [
      "By guessing random answers.",
      "By looking for key intent keywords in the sentence.",
      "By reading your thoughts through the microphone."
    ],
    correctIdx: 1
  },
  {
    id: 3,
    question: "3. What is supervised learning?",
    options: [
      "Learning where the computer has to make guesses with no labeled examples.",
      "Learning where human teachers watch the computer screen directly.",
      "Learning from a labeled dataset prepared by humans."
    ],
    correctIdx: 2
  }
];

export default function Activity18() {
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
      setFeedback({ type: 'error', msg: 'Please select an option to submit!' });
      return;
    }

    if (selectedOpt === currentQ.correctIdx) {
      setFeedback({ type: 'success', msg: 'Correct answer!' });
      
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
      setFeedback({ type: 'error', msg: 'Incorrect! Think about what you did in previous activities.' });
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Grade 3 AI Champion! 🎉</h2>
            <p>You successfully passed the final assessment and completed the curriculum!</p>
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
            {currentIdx === QUESTIONS.length - 1 ? 'Finish Assessment' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
}
