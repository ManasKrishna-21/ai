import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity12.config.json';
import styles from './Activity12.module.css';

const ROUNDS = [
  {
    target: "Robots 🤖",
    targetType: "robot",
    items: [
      { id: 1, type: "robot", emoji: "🤖" },
      { id: 2, type: "vehicle", emoji: "🚗" },
      { id: 3, type: "robot", emoji: "👾" },
      { id: 4, type: "animal", emoji: "🐶" },
      { id: 5, type: "robot", emoji: "🤖" },
      { id: 6, type: "vehicle", emoji: "🚲" },
      { id: 7, type: "plant", emoji: "🌸" },
      { id: 8, type: "robot", emoji: "⚙️" }, // count gears/mech as robot helper or keep simple
      { id: 9, type: "animal", emoji: "🐱" }
    ],
    correctIndices: [0, 2, 4] // Indices of robot items
  },
  {
    target: "Bicycles or Cars 🚲🚗",
    targetType: "vehicle",
    items: [
      { id: 1, type: "animal", emoji: "🦁" },
      { id: 2, type: "vehicle", emoji: "🚗" },
      { id: 3, type: "plant", emoji: "🌵" },
      { id: 4, type: "vehicle", emoji: "🚲" },
      { id: 5, type: "food", emoji: "🍕" },
      { id: 6, type: "vehicle", emoji: "🏎️" },
      { id: 7, type: "animal", emoji: "🐻" },
      { id: 8, type: "vehicle", emoji: "🛵" },
      { id: 9, type: "plant", emoji: "🌲" }
    ],
    correctIndices: [1, 3, 5, 7]
  }
];

export default function Activity12() {
  const { markComplete } = useProgress(config.id);
  const [currentRound, setCurrentRound] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const roundData = ROUNDS[currentRound];

  const handleCellClick = (index) => {
    if (feedback?.type === 'success') return;
    if (selectedIndices.includes(index)) {
      setSelectedIndices(prev => prev.filter(i => i !== index));
    } else {
      setSelectedIndices(prev => [...prev, index]);
    }
    setFeedback(null);
  };

  const handleVerify = () => {
    const correctAnswers = roundData.correctIndices;
    const isPerfect = 
      selectedIndices.length === correctAnswers.length &&
      selectedIndices.every(idx => correctAnswers.includes(idx));

    if (isPerfect) {
      setFeedback({ type: 'success', msg: 'Verification Successful! The Computer Vision AI correctly learned this object.' });
      setTimeout(() => {
        if (currentRound < ROUNDS.length - 1) {
          setCurrentRound(prev => prev + 1);
          setSelectedIndices([]);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Incorrect selection. The Computer Vision AI detected some mistakes! Look closely at the grid.' 
      });
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Computer Vision Expert! 🎉</h2>
            <p>You helped classify images to train a computer vision model correctly.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Identify features and train the image recognition system.</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.captchaHeader}>
          <span className={styles.subLabel}>Select all images with</span>
          <span className={styles.targetLabel}>{roundData.target}</span>
          <span className={styles.subLabel}>to prove you are teaching the AI correctly.</span>
        </div>

        <div className={styles.grid}>
          {roundData.items.map((item, idx) => (
            <div 
              key={item.id} 
              className={`${styles.cell} ${selectedIndices.includes(idx) ? styles.selected : ''}`}
              onClick={() => handleCellClick(idx)}
            >
              {item.emoji}
            </div>
          ))}
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <span className={styles.infoIcon} title="Clicking the correct blocks teaches the computer what these shapes look like.">ℹ️</span>
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>
            Verify AI
          </button>
        </div>
      </div>
    </div>
  );
}
