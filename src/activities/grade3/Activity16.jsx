import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

const ROUNDS = [
  {
    targetName: "Eagle 🦅 (Bird)",
    emoji: "🦅",
    features: [
      { id: 'f1', name: 'Wings 🪶', correct: true },
      { id: 'f2', name: 'Wheels 🛞', correct: false },
      { id: 'f3', name: 'Beak 🦜', correct: true },
      { id: 'f4', name: 'Saddle 🏇', correct: false },
      { id: 'f5', name: 'Feathers 🪶', correct: true },
      { id: 'f6', name: 'Engine ⚙️', correct: false }
    ]
  },
  {
    targetName: "Race Car 🏎️ (Vehicle)",
    emoji: "🏎️",
    features: [
      { id: 'f1', name: 'Wings 🪶', correct: false },
      { id: 'f2', name: 'Wheels 🛞', correct: true },
      { id: 'f3', name: 'Steering Wheel 🧭', correct: true },
      { id: 'f4', name: 'Beak 🦜', correct: false },
      { id: 'f5', name: 'Headlights 💡', correct: true },
      { id: 'f6', name: 'Tail 🐕', correct: false }
    ]
  }
];

export default function Activity16() {
  const { markComplete } = useProgress(config.id);

  const [currentRound, setCurrentRound] = useState(0);
  const [selectedFeatureIds, setSelectedFeatureIds] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const roundData = ROUNDS[currentRound];

  const handleToggleFeature = (id) => {
    if (selectedFeatureIds.includes(id)) {
      setSelectedFeatureIds(prev => prev.filter(fId => fId !== id));
    } else {
      setSelectedFeatureIds(prev => [...prev, id]);
    }
    setFeedback(null);
  };

  const handleExtract = () => {
    const correctFeatures = roundData.features.filter(f => f.correct).map(f => f.id);
    const selectedCorrect = selectedFeatureIds.filter(id => correctFeatures.includes(id));
    const selectedIncorrect = selectedFeatureIds.filter(id => !correctFeatures.includes(id));

    const isPerfect = 
      selectedCorrect.length === correctFeatures.length &&
      selectedIncorrect.length === 0;

    if (isPerfect) {
      setFeedback({ type: 'success', msg: 'Perfect Feature Extraction! The AI identified the target correctly.' });
      setTimeout(() => {
        if (currentRound < ROUNDS.length - 1) {
          setCurrentRound(prev => prev + 1);
          setSelectedFeatureIds([]);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Incorrect features selected! Look closely at the object and check its key features.' 
      });
    }
  };

  const handleReset = () => {
    setSelectedFeatureIds([]);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Feature Extraction Complete! 🎉</h2>
            <p>You trained the AI to identify objects by extracting their key characteristics.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Identify the core features of the target object to help the AI detect it.</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.targetCard}>
          <span className={styles.emoji}>{roundData.emoji}</span>
          <span className={styles.name}>{roundData.targetName}</span>
        </div>

        <div className={styles.featuresGrid}>
          {roundData.features.map(feature => (
            <button
              key={feature.id}
              className={`${styles.featureButton} ${selectedFeatureIds.includes(feature.id) ? styles.selected : ''}`}
              onClick={() => handleToggleFeature(feature.id)}
            >
              {feature.name}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleExtract}>Extract Features</button>
        </div>
      </div>
    </div>
  );
}
