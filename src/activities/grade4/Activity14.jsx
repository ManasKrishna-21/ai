import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

const QUESTIONS = [
  {
    id: 1,
    question: "1. A game website asks you to type in your home address and phone number to get a free item. What should you do?",
    options: [
      "Ask a parent or trusted adult first, and do not share private info with strangers.",
      "Type it in immediately to get the free item.",
      "Make up a fake address and phone number to fool the game."
    ],
    correctIdx: 0
  },
  {
    id: 2,
    question: "2. Someone sends you an unkind message in a group chat. What is the best action to take?",
    options: [
      "Send an even meaner message back to them.",
      "Ignore it, block them, and tell a trusted adult or teacher.",
      "Share their message with everyone in school to make fun of them."
    ],
    correctIdx: 1
  },
  {
    id: 3,
    question: "3. You found a cool drawing on a website and want to use it in your class report. How do you respect the creator?",
    options: [
      "Crop out the creator's name and say you drew it yourself.",
      "Use it without saying anything since it is on the internet.",
      "Include a caption giving credit to the original artist/source."
    ],
    correctIdx: 2
  }
];

export default function Activity14() {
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
      setFeedback({ type: 'success', msg: 'Correct! That is a safe and ethical decision.' });
      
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
      setFeedback({ type: 'error', msg: 'Wait, that is not the safest action. Think about privacy and ethics!' });
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Certified Digital Citizen! 🎉</h2>
            <p>You completed the online safety and digital ethics passport training.</p>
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
            {currentIdx === QUESTIONS.length - 1 ? 'Unlock Passport' : 'Next Scenario'}
          </button>
        </div>
      </div>
    </div>
  );
}
