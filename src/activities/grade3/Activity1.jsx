import React, { useState } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

const items = [
  { id: 1, name: 'Toaster', emoji: '🍞', desc: 'Heats bread when you push down the lever.', isAI: false },
  { id: 2, name: 'Smart Speaker', emoji: '🔊', desc: 'Answers your questions and learns your voice.', isAI: true },
  { id: 3, name: 'Calculator', emoji: '🧮', desc: 'Adds numbers together when you press buttons.', isAI: false },
  { id: 4, name: 'Self-Driving Car', emoji: '🚗', desc: 'Sees the road and decides when to turn or stop.', isAI: true },
  { id: 5, name: 'Bicycle', emoji: '🚲', desc: 'Moves forward when you pedal it.', isAI: false },
  { id: 6, name: 'Face Unlock', emoji: '📱', desc: 'Recognizes your face to unlock a phone.', isAI: true }
];

export default function Activity1() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null); // { isCorrect: boolean, text: string }
  const [isGameOver, setIsGameOver] = useState(false);

  const handleGuess = (guessIsAI) => {
    if (feedback) return; // Prevent multiple clicks

    const currentItem = items[currentIndex];
    const isCorrect = guessIsAI === currentItem.isAI;

    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback({
        isCorrect: true,
        text: `Correct! A ${currentItem.name} is ${currentItem.isAI ? 'an AI because it makes decisions and learns.' : 'NOT an AI because it only does exactly what you tell it to do.'}`
      });
    } else {
      setFeedback({
        isCorrect: false,
        text: `Oops! A ${currentItem.name} is actually ${currentItem.isAI ? 'an AI because it learns and thinks!' : 'NOT an AI, it just follows simple mechanical rules.'}`
      });
    }
  };

  const nextItem = () => {
    setFeedback(null);
    if (currentIndex + 1 < items.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsGameOver(true);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
    setIsGameOver(false);
  };

  if (isGameOver) {
    return (
      <div className={styles.container}>
        <div className={styles.endScreen}>
          <h2 className={styles.endTitle}>🎉 Great Job! 🎉</h2>
          <p className={styles.endScore}>You scored {score} out of {items.length}!</p>
          <p>{score >= 4 ? "You're an AI Expert!" : "Keep practicing to spot AI everywhere!"}</p>
          <button className={styles.btnRestart} onClick={restart}>Play Again</button>
        </div>
      </div>
    );
  }

  const currentItem = items[currentIndex];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.instructions}>Is it AI or Not AI? Look at the object and decide!</p>
      </div>

      <div className={styles.scoreBoard}>
        <span>Question {currentIndex + 1} / {items.length}</span>
        <span>Score: {score}</span>
      </div>

      <div className={styles.gameArea}>
        <div className={styles.card}>
          <div className={styles.emoji}>{currentItem.emoji}</div>
          <div className={styles.itemName}>{currentItem.name}</div>
          <div className={styles.itemDesc}>{currentItem.desc}</div>
          
          {!feedback && (
            <div className={styles.buttonContainer}>
              <button className={`${styles.btn} ${styles.btnAi}`} onClick={() => handleGuess(true)}>
                🤖 It's AI!
              </button>
              <button className={`${styles.btn} ${styles.btnNotAi}`} onClick={() => handleGuess(false)}>
                ⚙️ Not AI
              </button>
            </div>
          )}
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${feedback.isCorrect ? styles.feedbackCorrect : styles.feedbackWrong}`}>
            {feedback.text}
            <br />
            <button className={`${styles.btn} ${styles.btnNext}`} onClick={nextItem}>
              Next Object ➡️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
