import React, { useState } from 'react';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

const LEXICON = {
  love: 2,
  fast: 1,
  good: 1,
  broken: -2,
  useless: -1,
  slow: -1
};

export default function Activity6() {
  const [scores, setScores] = useState({ review1: '', review2: '', review3: '' });
  const [labels, setLabels] = useState({ review1: '', review2: '', review3: '' });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkSentiment = () => {
    const s1 = parseInt(scores.review1);
    const s2 = parseInt(scores.review2);
    const s3 = parseInt(scores.review3);

    if (s1 !== 3 || s2 !== -3 || s3 !== 0) {
      setFeedback('❌ Some calculated sentiment scores are incorrect. Add up the weights from the Lexicon table!');
      return;
    }

    if (labels.review1 !== 'positive' || labels.review2 !== 'negative' || labels.review3 !== 'neutral') {
      setFeedback('❌ Sentiment category labels do not match the scores. Positive is > 0, Negative is < 0, Neutral is 0.');
      return;
    }

    setFeedback('🎉 Outstanding! You correctly calculated the scores and classified the sentiment labels using a lexicon-based model!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setScores({ review1: '', review2: '', review3: '' });
    setLabels({ review1: '', review2: '', review3: '' });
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
        {/* Left Panel: Lexicon Weights Table */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📖 Reference Lexicon Table</h2>
          <p className={styles.panelSubtitle}>Use these polarity weights to score word occurrences in the feedback reviews:</p>

          <table className={styles.lexiconTable}>
            <thead>
              <tr>
                <th>Word Token</th>
                <th>Polarity Score</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(LEXICON).map(([word, val]) => (
                <tr key={word} className={val > 0 ? styles.rowPos : styles.rowNeg}>
                  <td><code>{word}</code></td>
                  <td><strong>{val > 0 ? `+${val}` : val}</strong></td>
                  <td>
                    <span className={val > 0 ? styles.badgePos : styles.badgeNeg}>
                      {val > 0 ? 'Positive' : 'Negative'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Panel: Classify Form */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗳️ Sentiment Classifier Console</h2>
          <p className={styles.panelSubtitle}>Compute scores and select the final classification output:</p>

          <div className={styles.reviewsList}>
            {/* Review 1 */}
            <div className={styles.reviewCard}>
              <p className={styles.reviewText}>"I <strong>love</strong> this <strong>fast</strong> tablet!"</p>
              <div className={styles.inputGroup}>
                <div className={styles.field}>
                  <label>Total Score:</label>
                  <input
                    type="number"
                    value={scores.review1}
                    onChange={(e) => setScores(prev => ({ ...prev, review1: e.target.value }))}
                    placeholder="e.g. 3"
                    disabled={completed}
                  />
                </div>
                <div className={styles.field}>
                  <label>Classification:</label>
                  <select
                    value={labels.review1}
                    onChange={(e) => setLabels(prev => ({ ...prev, review1: e.target.value }))}
                    disabled={completed}
                  >
                    <option value="">-- Select --</option>
                    <option value="positive">🟢 Positive</option>
                    <option value="negative">🔴 Negative</option>
                    <option value="neutral">⚪ Neutral</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className={styles.reviewCard}>
              <p className={styles.reviewText}>"This keyboard is <strong>broken</strong> and completely <strong>useless</strong>."</p>
              <div className={styles.inputGroup}>
                <div className={styles.field}>
                  <label>Total Score:</label>
                  <input
                    type="number"
                    value={scores.review2}
                    onChange={(prev) => {
                      const val = prev.target.value;
                      setScores(p => ({ ...p, review2: val }));
                    }}
                    placeholder="e.g. -3"
                    disabled={completed}
                  />
                </div>
                <div className={styles.field}>
                  <label>Classification:</label>
                  <select
                    value={labels.review2}
                    onChange={(e) => setLabels(prev => ({ ...prev, review2: e.target.value }))}
                    disabled={completed}
                  >
                    <option value="">-- Select --</option>
                    <option value="positive">🟢 Positive</option>
                    <option value="negative">🔴 Negative</option>
                    <option value="neutral">⚪ Neutral</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className={styles.reviewCard}>
              <p className={styles.reviewText}>"The screen is <strong>good</strong> but the stylus is <strong>slow</strong>."</p>
              <div className={styles.inputGroup}>
                <div className={styles.field}>
                  <label>Total Score:</label>
                  <input
                    type="number"
                    value={scores.review3}
                    onChange={(e) => setScores(prev => ({ ...prev, review3: e.target.value }))}
                    placeholder="e.g. 0"
                    disabled={completed}
                  />
                </div>
                <div className={styles.field}>
                  <label>Classification:</label>
                  <select
                    value={labels.review3}
                    onChange={(e) => setLabels(prev => ({ ...prev, review3: e.target.value }))}
                    disabled={completed}
                  >
                    <option value="">-- Select --</option>
                    <option value="positive">🟢 Positive</option>
                    <option value="negative">🔴 Negative</option>
                    <option value="neutral">⚪ Neutral</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkSentiment}>
                🔬 Run Lexicon Model
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Classifier 🔄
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
            **Lexicon-based Sentiment Analysis** matches word tokens to a pre-defined dictionary of scores (a lexicon).
            By summing up these positive and negative word scores, models output a final numerical polarity score.
            This score maps to class labels based on threshold values (Positive if greater than 0, Negative if less than 0, and Neutral if exactly 0).
          </p>
        </div>
      </footer>
    </div>
  );
}
