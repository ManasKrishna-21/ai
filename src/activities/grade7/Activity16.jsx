import React, { useState } from 'react';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

export default function Activity16() {
  const [fluVotes, setFluVotes] = useState('');
  const [coldVotes, setColdVotes] = useState('');
  const [ensemblePrediction, setEnsemblePrediction] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkVotes = () => {
    const numFlu = parseInt(fluVotes);
    const numCold = parseInt(coldVotes);

    if (numFlu !== 2 || numCold !== 1) {
      setFeedback('❌ The vote tally is incorrect. Count how many robot experts voted for Influenza and how many for Common Cold!');
      return;
    }

    if (ensemblePrediction !== 'influenza') {
      setFeedback('❌ Incorrect ensemble prediction. Since Influenza got 2 votes and Common Cold got 1, the majority vote must predict Influenza!');
      return;
    }

    setFeedback('🎉 Outstanding! You correctly tallied the votes and identified how Ensemble methods use majority voting to make more stable predictions!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setFluVotes('');
    setColdVotes('');
    setEnsemblePrediction('');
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
        {/* Left: Experts Cards */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🤖 Weak Learners (Classifier Experts)</h2>
          <p className={styles.panelSubtitle}>Three different ML models predict a patient's symptoms:</p>

          <div className={styles.expertsGrid}>
            {/* Robot 1 */}
            <div className={styles.expertCard}>
              <div className={styles.robotHeader}>
                <span className={styles.robotIcon}>🤖</span>
                <div>
                  <h4>Model A: KNN</h4>
                  <span className={styles.expertType}>Distance-based</span>
                </div>
              </div>
              <p className={styles.robotQuote}>
                "The patient symptoms are closest to my history logs of <strong>Influenza</strong>."
              </p>
            </div>

            {/* Robot 2 */}
            <div className={styles.expertCard}>
              <div className={styles.robotHeader}>
                <span className={styles.robotIcon}>👾</span>
                <div>
                  <h4>Model B: Decision Tree</h4>
                  <span className={styles.expertType}>Rule-based</span>
                </div>
              </div>
              <p className={styles.robotQuote}>
                "Tracing my branches (Fever ➔ High ➔ Cough), I predict <strong>Common Cold</strong>."
              </p>
            </div>

            {/* Robot 3 */}
            <div className={styles.expertCard}>
              <div className={styles.robotHeader}>
                <span className={styles.robotIcon}>🛸</span>
                <div>
                  <h4>Model C: Logistic Regression</h4>
                  <span className={styles.expertType}>Probability-based</span>
                </div>
              </div>
              <p className={styles.robotQuote}>
                "My probability equation gives 74% likelihood of <strong>Influenza</strong>."
              </p>
            </div>
          </div>
        </div>

        {/* Right: Ensemble Aggregator */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗳️ Voting Classifier Tally</h2>
          <p className={styles.panelSubtitle}>Tally the votes and predict the final ensemble output:</p>

          <div className={styles.votingContainer}>
            <div className={styles.tallyCard}>
              <h3>📊 Vote Tally</h3>
              <div className={styles.tallyInputGroup}>
                <div className={styles.tallyItem}>
                  <span>Influenza Votes:</span>
                  <input
                    type="number"
                    value={fluVotes}
                    onChange={(e) => setFluVotes(e.target.value)}
                    placeholder="?"
                    disabled={completed}
                  />
                </div>
                <div className={styles.tallyItem}>
                  <span>Common Cold Votes:</span>
                  <input
                    type="number"
                    value={coldVotes}
                    onChange={(e) => setColdVotes(e.target.value)}
                    placeholder="?"
                    disabled={completed}
                  />
                </div>
              </div>
            </div>

            <div className={styles.predictionCard}>
              <h3>🔮 Ensemble Prediction</h3>
              <label>What is the majority consensus prediction?</label>
              <select
                value={ensemblePrediction}
                onChange={(e) => setEnsemblePrediction(e.target.value)}
                className={styles.selectPrediction}
                disabled={completed}
              >
                <option value="">-- Choose Diagnosis --</option>
                <option value="influenza">Influenza</option>
                <option value="common_cold">Common Cold</option>
              </select>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkVotes}>
                🗳️ Submit Ensemble Vote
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
            In machine learning, **Ensemble Methods** combine the predictions of multiple individual models (often called "weak learners") to produce one final prediction.
            A **Voting Classifier** takes a simple majority vote: whichever category is predicted most frequently wins.
            This prevents any single model's biases or errors from dominating, leading to significantly higher accuracy and robust generalization!
          </p>
        </div>
      </footer>
    </div>
  );
}
