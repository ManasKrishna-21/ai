import React, { useState } from 'react';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

const RECORDS = [
  { id: 1, actual: '🐱 Cat', predicted: '🐱 Cat', status: 'Correct (TP)' },
  { id: 2, actual: '🐱 Cat', predicted: '🐱 Cat', status: 'Correct (TP)' },
  { id: 3, actual: '🐱 Cat', predicted: '🐱 Cat', status: 'Correct (TP)' },
  { id: 4, actual: '🐱 Cat', predicted: '🐱 Cat', status: 'Correct (TP)' },
  { id: 5, actual: '🐱 Cat', predicted: '🐶 Dog', status: 'Wrong (FN)' },
  { id: 6, actual: '🐶 Dog', predicted: '🐶 Dog', status: 'Correct (TN)' },
  { id: 7, actual: '🐶 Dog', predicted: '🐶 Dog', status: 'Correct (TN)' },
  { id: 8, actual: '🐶 Dog', predicted: '🐶 Dog', status: 'Correct (TN)' },
  { id: 9, actual: '🐶 Dog', predicted: '🐶 Dog', status: 'Correct (TN)' },
  { id: 10, actual: '🐶 Dog', predicted: '🐱 Cat', status: 'Wrong (FP)' }
];

export default function Activity15() {
  const [tp, setTp] = useState('');
  const [fp, setFp] = useState('');
  const [fn, setFn] = useState('');
  const [tn, setTn] = useState('');
  const [accuracy, setAccuracy] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const verifyMatrix = () => {
    const valTP = parseInt(tp);
    const valFP = parseInt(fp);
    const valFN = parseInt(fn);
    const valTN = parseInt(tn);
    const valAcc = parseFloat(accuracy);

    if (valTP !== 4 || valFP !== 1 || valFN !== 1 || valTN !== 4) {
      setFeedback('❌ Confusion Matrix cell values are incorrect. Review the counts of True Positives, False Positives, False Negatives, and True Negatives!');
      return;
    }

    if (valAcc !== 0.8 && valAcc !== 80) {
      setFeedback('❌ Matrix cells are correct, but Accuracy is wrong. Formula: (TP + TN) / Total = (4 + 4) / 10.');
      return;
    }

    setFeedback('🎉 Outstanding! You constructed the confusion matrix and calculated the accuracy (80%) successfully!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setTp('');
    setFp('');
    setFn('');
    setTn('');
    setAccuracy('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Record Table */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Image Model Predictions</h2>
          <p className={styles.panelSubtitle}>Count correct and incorrect predictions from 10 animal test images:</p>

          <div className={styles.tableContainer}>
            <table className={styles.recordsTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Actual Image</th>
                  <th>Model Prediction</th>
                  <th>Result Type</th>
                </tr>
              </thead>
              <tbody>
                {RECORDS.map(rec => (
                  <tr key={rec.id} className={rec.status.startsWith('Correct') ? styles.rowCorrect : styles.rowWrong}>
                    <td>#{rec.id}</td>
                    <td>{rec.actual}</td>
                    <td>{rec.predicted}</td>
                    <td>
                      <span className={rec.status.startsWith('Correct') ? styles.badgeCorrect : styles.badgeWrong}>
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel: Confusion Matrix & Accuracy Form */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧮 Confusion Matrix & Accuracy</h2>
          <p className={styles.panelSubtitle}>Fill in the matrix cells and compute model accuracy:</p>

          <div className={styles.matrixGrid}>
            <div className={styles.headerCell}></div>
            <div className={styles.headerCell}>Actual Cat</div>
            <div className={styles.headerCell}>Actual Dog</div>

            <div className={styles.sideHeaderCell}>Predict Cat</div>
            <div className={styles.inputCell}>
              <label>True Positive (TP)</label>
              <input
                type="number"
                value={tp}
                onChange={(e) => setTp(e.target.value)}
                placeholder="?"
                disabled={completed}
              />
            </div>
            <div className={styles.inputCell}>
              <label>False Positive (FP)</label>
              <input
                type="number"
                value={fp}
                onChange={(e) => setFp(e.target.value)}
                placeholder="?"
                disabled={completed}
              />
            </div>

            <div className={styles.sideHeaderCell}>Predict Dog</div>
            <div className={styles.inputCell}>
              <label>False Negative (FN)</label>
              <input
                type="number"
                value={fn}
                onChange={(e) => setFn(e.target.value)}
                placeholder="?"
                disabled={completed}
              />
            </div>
            <div className={styles.inputCell}>
              <label>True Negative (TN)</label>
              <input
                type="number"
                value={tn}
                onChange={(e) => setTn(e.target.value)}
                placeholder="?"
                disabled={completed}
              />
            </div>
          </div>

          <div className={styles.accuracyForm}>
            <h3>🎯 Accuracy Calculator</h3>
            <p className={styles.formula}>Accuracy = (TP + TN) / Total</p>
            <div className={styles.accInputGroup}>
              <input
                type="text"
                value={accuracy}
                onChange={(e) => setAccuracy(e.target.value)}
                placeholder="e.g. 0.8"
                disabled={completed}
              />
              <span className={styles.accPercentLabel}>decimal or %</span>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyMatrix}>
                🔬 Verify Evaluation
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Challenge 🔄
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
            Evaluating models goes beyond simple accuracy.
            A **Confusion Matrix** shows where predictions go wrong:
            - **True Positive (TP)**: Correctly predicting the presence of a class.
            - **True Negative (TN)**: Correctly predicting the absence of a class.
            - **False Positive (FP)**: Model alarms when no threat is present (Type I Error).
            - **False Negative (FN)**: Model misses a real threat (Type II Error, like missing a disease).
            Evaluating these error types tells us whether a model is safe to deploy!
          </p>
        </div>
      </footer>
    </div>
  );
}
