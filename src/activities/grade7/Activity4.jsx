import React, { useState } from 'react';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const CORRECT_ORDER = [
  { id: 'p1', title: '1. Data Collection', desc: 'Gathering raw sensors, logs, databases, or images.' },
  { id: 'p2', title: '2. Data Preprocessing', desc: 'Cleaning nulls, removing duplicates, and scaling inputs.' },
  { id: 'p3', title: '3. Feature Engineering', desc: 'Isolating the most predictive data columns/parameters.' },
  { id: 'p4', title: '4. Model Training', desc: 'Fitting dataset characteristics to algorithmic formulas.' },
  { id: 'p5', title: '5. Model Evaluation', desc: 'Validating prediction scores on held-out test groups.' },
  { id: 'p6', title: '6. Deployment', desc: 'Publishing the model to apps to make live predictions.' }
];

export default function Activity4() {
  const [pipeline, setPipeline] = useState([
    CORRECT_ORDER[3],
    CORRECT_ORDER[0],
    CORRECT_ORDER[5],
    CORRECT_ORDER[1],
    CORRECT_ORDER[4],
    CORRECT_ORDER[2]
  ]);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const moveItem = (index, direction) => {
    if (completed) return;
    const nextPipeline = [...pipeline];
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= pipeline.length) return;

    // Swap
    const temp = nextPipeline[index];
    nextPipeline[index] = nextPipeline[targetIndex];
    nextPipeline[targetIndex] = temp;

    setPipeline(nextPipeline);
    setFeedback('');
  };

  const checkPipeline = () => {
    const isCorrect = pipeline.every((item, idx) => item.id === CORRECT_ORDER[idx].id);

    if (isCorrect) {
      setFeedback('🎉 Correct! You successfully structured the Machine Learning engineering lifecycle pipeline!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect order. Tracing dependencies: data must be collected and cleaned before training or evaluation can happen. Try again!');
    }
  };

  const resetActivity = () => {
    setPipeline([
      CORRECT_ORDER[3],
      CORRECT_ORDER[0],
      CORRECT_ORDER[5],
      CORRECT_ORDER[1],
      CORRECT_ORDER[4],
      CORRECT_ORDER[2]
    ]);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Pipeline Sorter</h2>
          <p className={styles.panelSubtitle}>Use the Up (▲) and Down (▼) buttons on the cards to order the ML Pipeline chronologically:</p>

          <div className={styles.pipelineTimeline}>
            {pipeline.map((item, index) => (
              <div key={item.id} className={styles.timelineCard}>
                <div className={styles.moveButtons}>
                  <button 
                    onClick={() => moveItem(index, -1)}
                    disabled={index === 0 || completed}
                    className={styles.moveBtn}
                  >
                    ▲
                  </button>
                  <button 
                    onClick={() => moveItem(index, 1)}
                    disabled={index === pipeline.length - 1 || completed}
                    className={styles.moveBtn}
                  >
                    ▼
                  </button>
                </div>
                <div className={styles.cardInfo}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
                <div className={styles.indexCircle}>{index + 1}</div>
              </div>
            ))}
          </div>

          <div className={styles.actionRow}>
            {feedback && (
              <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
                <p>{feedback}</p>
              </div>
            )}
            <div className={styles.btnGroup}>
              {!completed ? (
                <button className={styles.btnVerify} onClick={checkPipeline}>
                  🔍 Verify Pipeline
                </button>
              ) : (
                <button className={styles.btnReset} onClick={resetActivity}>
                  Reset Challenge 🔄
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Reference details */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💡 Why does Order Matter?</h2>
          <p className={styles.panelSubtitle}>Examine how each stage acts as a foundation for the next:</p>

          <div className={styles.dependencyList}>
            <div className={styles.depCard}>
              <strong>📊 Collection ➔ Preprocessing</strong>
              <p>You cannot clean data or fill missing entries if you haven't gathered data in the first place!</p>
            </div>
            <div className={styles.depCard}>
              <strong>⚙️ Preprocessing ➔ Feature Engineering</strong>
              <p>Outliers and corrupted inputs must be pruned before computing statistical vectors and scaling characteristics.</p>
            </div>
            <div className={styles.depCard}>
              <strong>🧠 Engineering ➔ Training</strong>
              <p>Algorithms require structured numerical input. Raw textual categories or missing scales cause mathematical failures.</p>
            </div>
            <div className={styles.depCard}>
              <strong>🔬 Training ➔ Evaluation ➔ Deployment</strong>
              <p>We test trained models against a separate dataset to verify accuracy before exposing the logic to live clients.</p>
            </div>
          </div>
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            An **ML Pipeline** represents the automated steps used to clean, prepare, and train predictive models.
            In production, raw client requests must pass through the identical Preprocessing and Feature Engineering layers as the training data, ensuring matching dimensions before hitting the classifier weights!
          </p>
        </div>
      </footer>
    </div>
  );
}
