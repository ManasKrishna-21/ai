import React, { useState } from 'react';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

const MOCK_TEST_FRUITS = [
  { id: 't1', name: 'Green Granny Smith Apple', trueClass: 'Apple', desc: 'Green, round, hard skin' },
  { id: 't2', name: 'Mandarin Orange', trueClass: 'Orange', desc: 'Orange, small, squishy skin' },
  { id: 't3', name: 'Red Gala Apple', trueClass: 'Apple', desc: 'Red & yellow streaks, medium size' },
  { id: 't4', name: 'Grapefruit', trueClass: 'Orange', desc: 'Pinkish orange, large, bumpy skin' }
];

const STAGES = {
  1: {
    title: 'Stage 1: Tiny Dataset 🧪',
    objective: 'Load a tiny training set (1 Apple, 1 Orange) and test the classifier.',
    dataset: { Apple: 1, Orange: 1 },
    predictions: {
      t1: { pred: 'Orange', correct: false, explanation: 'Granny smith is green. Model has only seen red apples, so it guessed Orange!' },
      t2: { pred: 'Orange', correct: true, explanation: 'Mandarin is orange, matching the 1 training orange.' },
      t3: { pred: 'Apple', correct: true, explanation: 'Gala is red, matching the 1 training red apple.' },
      t4: { pred: 'Apple', correct: false, explanation: 'Grapefruit is large and yellow-pink. Model had no similar sample and guessed Apple.' }
    },
    accuracy: '50%'
  },
  2: {
    title: 'Stage 2: Balanced & Large Dataset ⚖️',
    objective: 'Train with a large, balanced set (6 Apples, 6 Oranges of diverse shapes & colors).',
    dataset: { Apple: 6, Orange: 6 },
    predictions: {
      t1: { pred: 'Apple', correct: true, explanation: 'Classifier knows apples can be green, red, or yellow!' },
      t2: { pred: 'Orange', correct: true, explanation: 'Model knows small mandarin characteristics map to oranges.' },
      t3: { pred: 'Apple', correct: true, explanation: 'Properly matched to apple patterns.' },
      t4: { pred: 'Orange', correct: true, explanation: 'Correctly identified bumpy-skinned citrus as an orange.' }
    },
    accuracy: '100%'
  },
  3: {
    title: 'Stage 3: Imbalanced Dataset ⚠️',
    objective: 'Train with a highly skewed dataset (9 Apples, only 1 Orange).',
    dataset: { Apple: 9, Orange: 1 },
    predictions: {
      t1: { pred: 'Apple', correct: true, explanation: 'Predicted Apple because of high training density.' },
      t2: { pred: 'Apple', correct: false, explanation: 'Misclassified! With 90% apples in training, model is heavily biased towards predicting Apple.' },
      t3: { pred: 'Apple', correct: true, explanation: 'Correctly classified Gala apple.' },
      t4: { pred: 'Apple', correct: false, explanation: 'Misclassified! Biased model labeled the grapefruit as an Apple.' }
    },
    accuracy: '50%'
  }
};

export default function Activity2() {
  const [activeStage, setActiveStage] = useState(1);
  const [isTrained, setIsTrained] = useState(false);
  const [stageProgress, setStageProgress] = useState({ 1: false, 2: false, 3: false });
  const [completed, setCompleted] = useState(false);

  const trainModel = () => {
    setIsTrained(true);
    const nextProgress = { ...stageProgress, [activeStage]: true };
    setStageProgress(nextProgress);

    // Verify if all stages are completed
    if (nextProgress[1] && nextProgress[2] && nextProgress[3]) {
      setCompleted(true);
    }
  };

  const handleStageSelect = (stageNum) => {
    setActiveStage(stageNum);
    setIsTrained(false);
  };

  const resetActivity = () => {
    setActiveStage(1);
    setIsTrained(false);
    setStageProgress({ 1: false, 2: false, 3: false });
    setCompleted(false);
  };

  const currentStageInfo = STAGES[activeStage];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {/* Tabs */}
      <nav className={styles.tabs}>
        {[1, 2, 3].map((num) => (
          <button
            key={num}
            onClick={() => handleStageSelect(num)}
            className={`${styles.tabBtn} ${activeStage === num ? styles.activeTab : ''} ${stageProgress[num] ? styles.stageChecked : ''}`}
          >
            {STAGES[num].title} {stageProgress[num] && '✅'}
          </button>
        ))}
      </nav>

      <div className={styles.mainGrid}>
        {/* Dataset Panel */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Training Dataset Configuration</h2>
          <p className={styles.panelSubtitle}>{currentStageInfo.objective}</p>

          <div className={styles.datasetVisualizer}>
            <div className={styles.datasetCol}>
              <h4>🍎 Apple Training Samples ({currentStageInfo.dataset.Apple})</h4>
              <div className={styles.fruitsContainer}>
                {Array.from({ length: currentStageInfo.dataset.Apple }).map((_, i) => (
                  <span key={i} className={styles.fruitEmoji} title="Apple sample">🍎</span>
                ))}
              </div>
            </div>

            <div className={styles.datasetCol}>
              <h4>🍊 Orange Training Samples ({currentStageInfo.dataset.Orange})</h4>
              <div className={styles.fruitsContainer}>
                {Array.from({ length: currentStageInfo.dataset.Orange }).map((_, i) => (
                  <span key={i} className={styles.fruitEmoji} title="Orange sample">🍊</span>
                ))}
              </div>
            </div>
          </div>

          <button 
            className={styles.btnTrain}
            onClick={trainModel}
            disabled={isTrained}
          >
            {isTrained ? '⚙️ Model Trained!' : '🚀 Train Classifier Model'}
          </button>
        </div>

        {/* Predictions Panel */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Classifier Test Accuracy</h2>
          <p className={styles.panelSubtitle}>Test the model against unknown validation fruits:</p>

          {!isTrained ? (
            <div className={styles.emptyPredictions}>
              <span className={styles.emptyIcon}>🤖</span>
              <p>Train the model on the left to review test predictions.</p>
            </div>
          ) : (
            <div className={styles.predictionsList}>
              <div className={styles.accuracyHeader}>
                <h3>Test Set Accuracy: <span className={activeStage === 2 ? styles.accuracyHigh : styles.accuracyLow}>{currentStageInfo.accuracy}</span></h3>
              </div>

              <div className={styles.testItemsGrid}>
                {MOCK_TEST_FRUITS.map(item => {
                  const result = currentStageInfo.predictions[item.id];
                  return (
                    <div key={item.id} className={`${styles.testCard} ${result.correct ? styles.testCorrect : styles.testIncorrect}`}>
                      <div className={styles.testCardHeader}>
                        <span>{item.trueClass === 'Apple' ? '🍎' : '🍊'} <strong>{item.name}</strong></span>
                        <span className={styles.resultBadge}>{result.correct ? 'Correct' : 'Incorrect'}</span>
                      </div>
                      <p className={styles.testDesc}>{item.desc}</p>
                      <div className={styles.predictionRow}>
                        <span>Target: <strong>{item.trueClass}</strong></span>
                        <span>Predicted: <strong>{result.pred}</strong></span>
                      </div>
                      <p className={styles.explanation}>{result.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>⚖️🍎📊</div>
            <h2>Data Architect Mastered!</h2>
            <p>
              You've successfully explored how dataset structure shapes artificial intelligence!
            </p>
            <div className={styles.takeawaysList}>
              <div className={styles.takeawayItem}>
                <strong>🧪 Tiny Datasets</strong> fail to capture the standard feature variations in categories.
              </div>
              <div className={styles.takeawayItem}>
                <strong>⚖️ Large & Balanced Datasets</strong> enable generalizable learning across multiple visual dimensions.
              </div>
              <div className={styles.takeawayItem}>
                <strong>⚠️ Imbalanced Datasets</strong> bias classifiers to choose the over-represented class, ignoring minority feature weights.
              </div>
            </div>
            <button className={styles.btnResetGame} onClick={resetActivity}>
              Restart Simulation 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            A classifier model is only as good as the **Training Data** it is fed.
            If your training data is too small, the model will overfit to specific examples.
            If the data is **imbalanced**, the model will develop a prediction **bias** towards the majority class because it represents the path of least resistance to minimize overall mathematical loss!
          </p>
        </div>
      </footer>
    </div>
  );
}
