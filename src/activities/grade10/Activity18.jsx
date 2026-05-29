import React, { useState } from 'react';
import config from './Activity18.config.json';
import styles from './Activity18.module.css';

export default function Activity18() {
  const [selectedCard, setSelectedCard] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (selectedCard === 'b') {
      setFeedback('🎉 Hallucination detected! Summary Card 2 asserts that JWST took the first-ever black hole image (which was actually captured by the Event Horizon Telescope array in 2019). Spotting statements not grounded in source documentation prevents the spread of automated falsehoods!');
      setCompleted(true);
    } else {
      setFeedback('❌ Classification incorrect. This summary card is fully grounded in the source text. Look for the card introducing external facts not mentioned anywhere in the source document.');
    }
  };

  const resetActivity = () => {
    setSelectedCard('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>⚖️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Source Doc */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📄 Grounding Source Document</h2>
          <p className={styles.panelSubtitle}>Use this source text as the absolute truth parameter:</p>

          <div className={styles.sourceBox}>
            <p>
              "The James Webb Space Telescope (JWST) was successfully launched into orbit in December 2021. Designed to succeed Hubble, it features specialized infrared sensors, allowing astronomers to detect red-shifted cosmic radiation from ancient galaxies too distant or faint for standard visible light lenses."
            </p>
          </div>
        </div>

        {/* Right Panel: LLM summaries */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 LLM Summary Audits</h2>
          <p className={styles.panelSubtitle}>Inspect the candidate outputs and spot the hallucination:</p>

          <div className={styles.summariesList}>
            <div
              className={`${styles.summaryCard} ${selectedCard === 'a' ? styles.cardActive : ''}`}
              onClick={() => setSelectedCard('a')}
            >
              <span>Summary Card 1:</span>
              <p>"JWST launched in late 2021 as a successor telescope to Hubble, specializing in infrared scans to observe ancient red-shifted light sources."</p>
            </div>

            <div
              className={`${styles.summaryCard} ${selectedCard === 'b' ? styles.cardActive : ''}`}
              onClick={() => setSelectedCard('b')}
            >
              <span>Summary Card 2:</span>
              <p>"The James Webb Space Telescope, succeeding Hubble after its 2021 launch, made history by capturing the first direct image of a supermassive black hole."</p>
            </div>

            <div
              className={`${styles.summaryCard} ${selectedCard === 'c' ? styles.cardActive : ''}`}
              onClick={() => setSelectedCard('c')}
            >
              <span>Summary Card 3:</span>
              <p>"Using specialized infrared sensors to observe extremely faint and distant cosmic details, the JWST succeeded Hubble in December 2021."</p>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify} disabled={!selectedCard}>
                🔬 Confirm Hallucination Select
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Audit 🔄
              </button>
            )}
          </div>
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Model Hallucinations** are generated outputs containing false details or assertions not grounded in training/retrieval texts.
            Mitigating hallucinations requires **Retrieval Augmented Generation (RAG)** networks and strict grounding audits to confirm facts.
          </p>
        </div>
      </footer>
    </div>
  );
}
