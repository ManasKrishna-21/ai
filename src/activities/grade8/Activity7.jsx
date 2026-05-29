import React, { useState } from 'react';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

export default function Activity7() {
  const [robotCount, setRobotCount] = useState('');
  const [cleanCount, setCleanCount] = useState('');
  const [deskCount, setDeskCount] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkVector = () => {
    const rc = parseInt(robotCount);
    const cc = parseInt(cleanCount);
    const dc = parseInt(deskCount);

    if (rc === 1 && cc === 2 && dc === 0) {
      setFeedback('🎉 Absolutely correct! The frequency vector is [1, 2, 0]. By translating text tokens into numerical vectors based on a fixed vocabulary, machine learning models can finally perform mathematical algorithms on words!');
      setCompleted(true);
    } else {
      setFeedback('❌ The counts do not match the sentence. Count how many times each vocabulary word appears in the phrase: "clean robot clean".');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setRobotCount('');
    setCleanCount('');
    setDeskCount('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>💬 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Document Swatch */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📄 Document Query</h2>
          <p className={styles.panelSubtitle}>Here is the text query document we need to convert into numbers:</p>
          
          <div className={styles.documentCard}>
            <p className={styles.docText}>"clean robot clean"</p>
          </div>

          <div className={styles.vocabularyCard}>
            <h4>📖 Vocabulary Index:</h4>
            <ol className={styles.vocList}>
              <li>Index 0: <code>robot</code></li>
              <li>Index 1: <code>clean</code></li>
              <li>Index 2: <code>desk</code></li>
            </ol>
          </div>
        </div>

        {/* Right Panel: Frequency inputs & live vector */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔢 Term Frequency Inputs</h2>
          <p className={styles.panelSubtitle}>Input the count of each vocabulary term in the document query:</p>

          <div className={styles.inputsGrid}>
            <div className={styles.fieldRow}>
              <span className={styles.indexBadge}>Idx 0</span>
              <label className={styles.fieldLabel}>robot:</label>
              <input
                type="number"
                value={robotCount}
                onChange={(e) => setRobotCount(e.target.value)}
                placeholder="Count"
                className={styles.numInput}
                disabled={completed}
              />
            </div>

            <div className={styles.fieldRow}>
              <span className={styles.indexBadge}>Idx 1</span>
              <label className={styles.fieldLabel}>clean:</label>
              <input
                type="number"
                value={cleanCount}
                onChange={(e) => setCleanCount(e.target.value)}
                placeholder="Count"
                className={styles.numInput}
                disabled={completed}
              />
            </div>

            <div className={styles.fieldRow}>
              <span className={styles.indexBadge}>Idx 2</span>
              <label className={styles.fieldLabel}>desk:</label>
              <input
                type="number"
                value={deskCount}
                onChange={(e) => setDeskCount(e.target.value)}
                placeholder="Count"
                className={styles.numInput}
                disabled={completed}
              />
            </div>
          </div>

          <div className={styles.vectorOutput}>
            <h4>📟 Live Output Vector:</h4>
            <div className={styles.vectorBox}>
              [ {robotCount !== '' ? robotCount : '?'} , {cleanCount !== '' ? cleanCount : '?'} , {deskCount !== '' ? deskCount : '?'} ]
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkVector}>
                🔬 Verify Frequency Vector
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Vector 🔄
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
            The **Bag of Words (BoW)** model is a simple representation used in natural language processing.
            In this model, a text is represented as the bag (multiset) of its words, disregarding grammar and word order but keeping multiplicity.
            This frequency count builds a numerical vector that matches the exact length of the project's vocabulary.
          </p>
        </div>
      </footer>
    </div>
  );
}
