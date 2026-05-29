import React, { useState } from 'react';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

const MATCHES = [
  { id: 'feat1', name: 'Standardized Test Percent', formula: '(PointsObtained / TotalPoints) * 100', matchId: 'formulaA' },
  { id: 'feat2', name: 'House Price Per SqFt', formula: 'TotalPrice / SquareFootage', matchId: 'formulaB' },
  { id: 'feat3', name: 'Is Weekend? (Binary Flag)', formula: '1 if Day is Sat/Sun else 0', matchId: 'formulaC' },
  { id: 'feat4', name: 'Text Word Count', formula: 'len(ReviewText.split())', matchId: 'formulaD' }
];

export default function Activity14() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [connections, setConnections] = useState({}); // { featureId: formulaMatchId }
  const [selectedReason, setSelectedReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const selectFeatureNode = (id) => {
    setSelectedFeature(id);
  };

  const connectToFormula = (formulaId) => {
    if (!selectedFeature) {
      setFeedback('⚠️ Click a Feature box on the left first, then select its matching Formula!');
      return;
    }
    setConnections(prev => ({
      ...prev,
      [selectedFeature]: formulaId
    }));
    setSelectedFeature(null);
    setFeedback('');
  };

  const checkAnswers = () => {
    // Check connections
    const isAllConnected = MATCHES.every(item => connections[item.id] === item.matchId);
    if (!isAllConnected) {
      setFeedback('❌ Some formula matches are incorrect or incomplete. Review your lines!');
      return;
    }

    if (selectedReason !== 'B') {
      setFeedback('❌ Connection is correct, but your conceptual reason is incorrect. Think about scaling and consistency.');
      return;
    }

    setFeedback('🎉 Outstanding! You successfully mapped the engineered features to their formulas and recognized the power of normalization!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setSelectedFeature(null);
    setConnections({});
    setSelectedReason('');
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
        {/* Left Panel: Matching Game */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧩 Formula Matching Board</h2>
          <p className={styles.panelSubtitle}>Click a Feature on the left, then click its corresponding formula calculation on the right:</p>

          <div className={styles.matchBoard}>
            {/* Column 1: Features */}
            <div className={styles.column}>
              <h4>💡 Engineered Feature</h4>
              {MATCHES.map(item => (
                <button
                  key={item.id}
                  onClick={() => selectFeatureNode(item.id)}
                  className={`${styles.nodeBtn} ${selectedFeature === item.id ? styles.nodeBtnSelected : ''} ${connections[item.id] ? styles.nodeBtnConnected : ''}`}
                  disabled={completed}
                >
                  {item.name}
                  {connections[item.id] && <span className={styles.checkMark}>✓</span>}
                </button>
              ))}
            </div>

            {/* Column 2: Formulas */}
            <div className={styles.column}>
              <h4>🧮 Mathematical Formula</h4>
              {MATCHES.map(item => {
                // Find who connected here
                const connectedFeatureName = MATCHES.find(m => connections[m.id] === item.matchId)?.name || '';

                return (
                  <button
                    key={item.matchId}
                    onClick={() => connectToFormula(item.matchId)}
                    className={`${styles.formulaBtn} ${connectedFeatureName ? styles.formulaBtnConnected : ''}`}
                    disabled={completed}
                  >
                    <code>{item.formula}</code>
                    {connectedFeatureName && (
                      <div className={styles.connectorLabel}>➔ {connectedFeatureName}</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel: Theory Challenge */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>❓ Conceptual Reasoning</h2>
          <p className={styles.panelSubtitle}>Why is feature engineering so vital for machine learning?</p>

          <div className={styles.quizQuestion}>
            <p className={styles.questionText}>
              <strong>Why is it better to train a model on "PercentageScore" instead of raw "PointsObtained"?</strong>
            </p>

            <div className={styles.optionsList}>
              <button
                onClick={() => setSelectedReason('A')}
                className={`${styles.optionItem} ${selectedReason === 'A' ? styles.optionItemActive : ''}`}
                disabled={completed}
              >
                <span>A</span>
                <p>Percentages are whole numbers and run faster in Python memory.</p>
              </button>

              <button
                onClick={() => setSelectedReason('B')}
                className={`${styles.optionItem} ${selectedReason === 'B' ? styles.optionItemActive : ''}`}
                disabled={completed}
              >
                <span>B</span>
                <p>It normalizes data, enabling the model to directly compare tests of different length (e.g. 18/20 vs 45/50).</p>
              </button>

              <button
                onClick={() => setSelectedReason('C')}
                className={`${styles.optionItem} ${selectedReason === 'C' ? styles.optionItemActive : ''}`}
                disabled={completed}
              >
                <span>C</span>
                <p>Features must always be decimals between 0 and 1 for neural networks to activate.</p>
              </button>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnCheck} onClick={checkAnswers}>
                Verify Connections 🧪
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Board 🔄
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
            **Feature Engineering** is the art of transforming raw input data variables into new columns that expose the underlying patterns of the problem more clearly.
            By computing ratios (Price/SqFt), flags (IsWeekend), or normalized scores, we help simpler algorithms identify patterns that they would otherwise fail to isolate in raw variables!
          </p>
        </div>
      </footer>
    </div>
  );
}
