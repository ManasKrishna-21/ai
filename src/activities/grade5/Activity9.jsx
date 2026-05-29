import React, { useState } from 'react';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

const TRAINING_ITEMS = [
  { id: 't1', name: 'Red Apple', emoji: '🍎', category: 'fruit' },
  { id: 't2', name: 'Green Broccoli', emoji: '🥦', category: 'vegetable' },
  { id: 't3', name: 'Strawberry', emoji: '🍓', category: 'fruit' },
  { id: 't4', name: 'Orange Carrot', emoji: '🥕', category: 'vegetable' },
  { id: 't5', name: 'Sweet Cherry', emoji: '🍒', category: 'fruit' },
  { id: 't6', name: 'Fresh Cucumber', emoji: '🥒', category: 'vegetable' }
];

const TEST_ITEMS = [
  { id: 'test1', name: 'Yellow Banana', emoji: '🍌', expected: 'fruit', fact: 'Botanically and culinarily a fruit!' },
  { id: 'test2', name: 'Red Tomato', emoji: '🍅', expected: 'fruit', fact: 'A famous edge-case! Botanically a fruit, but culinarily treated as a vegetable. This can confuse AI systems!' }
];

export default function Activity9() {
  const [sortedItems, setSortedItems] = useState({}); // itemId -> category ('fruit' or 'vegetable')
  const [selectedItem, setSelectedItem] = useState(null);
  const [trainingState, setTrainingState] = useState('idle'); // 'idle', 'training', 'trained'
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [testResult, setTestResult] = useState(null); // { item, prediction, isCorrect }
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const selectItem = (item) => {
    setSelectedItem(item);
    setFeedback(`Selected "${item.name}". Click "Fruits Bin" or "Vegetables Bin" to sort it.`);
  };

  const sortItem = (category) => {
    if (!selectedItem) return;
    setSortedItems({ ...sortedItems, [selectedItem.id]: category });
    setSelectedItem(null);
    setFeedback(`Sorted ${selectedItem.name} into ${category === 'fruit' ? '🍎 Fruits' : '🥦 Vegetables'}.`);
  };

  const handleTrain = () => {
    // Check if all items sorted
    const allSorted = TRAINING_ITEMS.every(item => sortedItems[item.id]);
    if (!allSorted) {
      setFeedback('⚠️ Please sort all 6 items before training the classification model.');
      return;
    }

    setTrainingState('training');
    setTrainingProgress(0);
    setFeedback('⚙️ AI Model: Extracting color, shape, and texture features...');

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setTrainingProgress(progress);
      if (progress === 100) {
        clearInterval(interval);
        setTrainingState('trained');
        setFeedback('✅ Model trained successfully! You can now test it with unseen items.');
      }
    }, 400);
  };

  const handleTest = (testItem) => {
    // Evaluate correctness based on user's training dataset!
    // E.g. did they sort all fruits into 'fruit' and vegetables into 'vegetable'?
    const isDatasetPerfect = TRAINING_ITEMS.every(
      (item) => sortedItems[item.id] === item.category
    );

    let prediction = '';
    if (isDatasetPerfect) {
      prediction = testItem.expected;
    } else {
      // Predict based on majority or just random/incorrectly labeled categories
      prediction = Math.random() > 0.5 ? 'fruit' : 'vegetable';
    }

    setTestResult({
      item: testItem,
      prediction: prediction,
      isCorrect: prediction === testItem.expected
    });

    if (testItem.id === 'test2') {
      setCompleted(true);
    }
  };

  const resetActivity = () => {
    setSortedItems({});
    setSelectedItem(null);
    setTrainingState('idle');
    setTrainingProgress(0);
    setTestResult(null);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>👁️ Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Classifier Sorter */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Training Dataset Sorter</h2>
          <p className={styles.panelSubtitle}>Sort food items to build a labeled dataset for the AI model.</p>

          <div className={styles.datasetRow}>
            {/* Unsorted Items */}
            <div className={styles.unsortedBox}>
              <h3>Unlabeled Items</h3>
              <div className={styles.itemsGrid}>
                {TRAINING_ITEMS.map((item) => {
                  const isSorted = sortedItems[item.id] !== undefined;
                  if (isSorted) return null;
                  return (
                    <button
                      key={item.id}
                      className={`${styles.itemCard} ${selectedItem?.id === item.id ? styles.itemCardSelected : ''}`}
                      onClick={() => selectItem(item)}
                      disabled={trainingState !== 'idle'}
                    >
                      <span className={styles.itemEmoji}>{item.emoji}</span>
                      <span className={styles.itemName}>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={styles.binsRow}>
            {/* Fruits Bin */}
            <div className={styles.bin} onClick={() => sortItem('fruit')}>
              <h3 className={styles.binTitleFruit}>🍎 Fruits Bin</h3>
              <div className={styles.binContent}>
                {TRAINING_ITEMS.filter(item => sortedItems[item.id] === 'fruit').map(item => (
                  <span key={item.id} className={styles.placedItem}>
                    {item.emoji} {item.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Vegetables Bin */}
            <div className={styles.bin} onClick={() => sortItem('vegetable')}>
              <h3 className={styles.binTitleVeg}>🥦 Vegetables Bin</h3>
              <div className={styles.binContent}>
                {TRAINING_ITEMS.filter(item => sortedItems[item.id] === 'vegetable').map(item => (
                  <span key={item.id} className={styles.placedItem}>
                    {item.emoji} {item.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            {trainingState === 'idle' && (
              <button className={styles.btnTrain} onClick={handleTrain}>
                🤖 Train Model
              </button>
            )}

            {trainingState === 'training' && (
              <div className={styles.progressBarWrapper}>
                <div className={styles.progressBar} style={{ width: `${trainingProgress}%` }} />
                <span className={styles.progressText}>Training Epochs: {trainingProgress}%</span>
              </div>
            )}

            {trainingState === 'trained' && (
              <span className={styles.trainedStatus}>✅ Model Trained & Active</span>
            )}

            <button className={styles.btnReset} onClick={resetActivity}>
              Reset dataset 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        {/* Right: Model Test Bench */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧪 Model Test Bench</h2>
          <p className={styles.panelSubtitle}>Input unseen test items to verify classification accuracy.</p>

          {trainingState !== 'trained' ? (
            <div className={styles.emptyTestBench}>
              <p>📭 Train the classification model on the left to unlock testing.</p>
            </div>
          ) : (
            <div className={styles.testBenchActive}>
              <h3>Test Categories</h3>
              <div className={styles.testButtons}>
                {TEST_ITEMS.map((testItem) => (
                  <button
                    key={testItem.id}
                    className={styles.testBtn}
                    onClick={() => handleTest(testItem)}
                  >
                    Test with {testItem.emoji} {testItem.name}
                  </button>
                ))}
              </div>

              {testResult && (
                <div className={styles.testResultCard}>
                  <h4>Test Image: {testResult.item.emoji} {testResult.item.name}</h4>
                  <div className={styles.predictionRow}>
                    <span>AI Prediction: </span>
                    <strong className={testResult.isCorrect ? styles.predCorrect : styles.predIncorrect}>
                      {testResult.prediction === 'fruit' ? '🍎 Fruit' : '🥦 Vegetable'}
                    </strong>
                  </div>
                  <p className={styles.factText}>💡 {testResult.item.fact}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🥦🍎🤖</div>
            <h2>Supervised Learning Master!</h2>
            <p>You created a labeled dataset and trained a supervised classification model to recognize unseen items.</p>
            <button className={styles.btnResetGame} onClick={resetActivity}>
              Start Over 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Supervised Learning** is a type of machine learning where the model is trained on a labeled dataset (data that has names or categories, like 'fruit').
            The model analyzes features (like shape, color, and size) of these items, allowing it to predict categories for new, unseen test data!
          </p>
        </div>
      </footer>
    </div>
  );
}
