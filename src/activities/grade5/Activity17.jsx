import React, { useState } from 'react';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

const QUESTIONS = [
  {
    id: 1,
    text: 'What is the single point of failure in a Star network topology?',
    options: [
      { text: 'A) The peripheral computers', isCorrect: false },
      { text: 'B) The Central Switch/Router', isCorrect: true },
      { text: 'C) The Main Server database', isCorrect: false },
      { text: 'D) The ethernet cables', isCorrect: false }
    ],
    explanation: 'In a Star network, all devices connect to a central hub (the Switch). If the central hub fails, all communication in the network drops completely!'
  },
  {
    id: 2,
    text: 'If a search list is NOT sorted, which search algorithm must we use?',
    options: [
      { text: 'A) Binary Search', isCorrect: false },
      { text: 'B) Linear Search', isCorrect: true },
      { text: 'C) Hash Indexing', isCorrect: false },
      { text: 'D) Bubble Search', isCorrect: false }
    ],
    explanation: 'Linear search can find elements in unsorted lists. Binary Search requires a pre-sorted list to divide and conquer!'
  },
  {
    id: 3,
    text: 'In binary math, what decimal value does the binary byte 1010 represent?',
    options: [
      { text: 'A) 5', isCorrect: false },
      { text: 'B) 8', isCorrect: false },
      { text: 'C) 10', isCorrect: true },
      { text: 'D) 12', isCorrect: false }
    ],
    explanation: 'Place values are 8s, 4s, 2s, and 1s. 1010 corresponds to (1 * 8) + (0 * 4) + (1 * 2) + (0 * 1) = 8 + 2 = 10!'
  },
  {
    id: 4,
    text: 'What happens when a machine learning model is trained on a biased dataset?',
    options: [
      { text: 'A) It runs faster', isCorrect: false },
      { text: 'B) It makes unfair/inaccurate predictions', isCorrect: true },
      { text: 'C) It deletes data', isCorrect: false },
      { text: 'D) It self-corrects', isCorrect: false }
    ],
    explanation: 'A model is only as good as its training data. Biased or unbalanced datasets lead to unfair predictions that ignore underrepresented groups!'
  },
  {
    id: 5,
    text: 'In SQL database queries, what does the SELECT clause specify?',
    options: [
      { text: 'A) Which rows to filter', isCorrect: false },
      { text: 'B) Which columns to project/display', isCorrect: true },
      { text: 'C) Which table to search from', isCorrect: false },
      { text: 'D) The database name', isCorrect: false }
    ],
    explanation: 'SELECT determines which fields (columns) are projected. FROM specifies the table, and WHERE filters the rows!'
  }
];

export default function Activity17() {
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const selectOption = (optIdx) => {
    if (answered) return;
    setSelectedOpt(optIdx);
  };

  const submitAnswer = () => {
    if (selectedOpt === null || answered) return;
    
    setAnswered(true);
    const isCorrect = QUESTIONS[qIndex].options[selectedOpt].isCorrect;
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (qIndex < QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
      setSelectedOpt(null);
      setAnswered(false);
    } else {
      setCompleted(true);
    }
  };

  const resetActivity = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setAnswered(false);
    setScore(0);
    setCompleted(false);
  };

  const currentQ = QUESTIONS[qIndex];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎓 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {!completed ? (
        <div className={styles.panel}>
          <div className={styles.progressHeader}>
            <span>Question {qIndex + 1} of {QUESTIONS.length}</span>
            <span>Score: {score}/{qIndex + (answered ? 1 : 0)}</span>
          </div>

          <div className={styles.progressBarWrapper}>
            <div className={styles.progressBar} style={{ width: `${((qIndex + (answered ? 1 : 0)) / QUESTIONS.length) * 100}%` }} />
          </div>

          <div className={styles.questionSection}>
            <h2 className={styles.questionText}>{currentQ.text}</h2>
            <div className={styles.optionsList}>
              {currentQ.options.map((opt, idx) => {
                let optStyle = styles.optionBtn;
                if (selectedOpt === idx) {
                  optStyle = `${styles.optionBtn} ${styles.optionSelected}`;
                }
                if (answered) {
                  if (opt.isCorrect) {
                    optStyle = `${styles.optionBtn} ${styles.optionCorrect}`;
                  } else if (selectedOpt === idx) {
                    optStyle = `${styles.optionBtn} ${styles.optionIncorrect}`;
                  } else {
                    optStyle = `${styles.optionBtn} ${styles.optionDimmed}`;
                  }
                }

                return (
                  <button
                    key={idx}
                    className={optStyle}
                    onClick={() => selectOption(idx)}
                    disabled={answered}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.actions}>
            {!answered ? (
              <button
                className={styles.btnPrimary}
                onClick={submitAnswer}
                disabled={selectedOpt === null}
              >
                Submit Answer ➡️
              </button>
            ) : (
              <div className={styles.explanationSection}>
                <div className={styles.explanationCard}>
                  <p>💡 {currentQ.explanation}</p>
                </div>
                <button className={styles.btnPrimary} onClick={nextQuestion}>
                  {qIndex === QUESTIONS.length - 1 ? 'Finish Quest 🎓' : 'Next Question ➡️'}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.panel}>
          <div className={styles.graduationCard}>
            <div className={styles.graduationEmoji}>🎓✨🏅</div>
            <h2>Knowledge Quest Completed!</h2>
            <p>You successfully finished the Grade 5 Computer Science Knowledge Quest.</p>
            <p className={styles.scoreText}>Final Score: <strong>{score} / {QUESTIONS.length}</strong></p>
            
            {score === QUESTIONS.length ? (
              <div className={styles.certBadge}>
                🎖️ PERFECT SCORE - GRADE 5 GRADUATE
              </div>
            ) : (
              <p>Great effort! Review the hints and try again to get a perfect score.</p>
            )}

            <button className={styles.btnReset} onClick={resetActivity}>
              Restart Quest 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Reviewing concepts helps cement your understanding of databases, algorithm complexity, networks, binary calculations, and ethical artificial intelligence.
            Ready to proceed to **Grade 6**?
          </p>
        </div>
      </footer>
    </div>
  );
}
