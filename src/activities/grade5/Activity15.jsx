import React, { useState } from 'react';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

export default function Activity15() {
  const [step, setStep] = useState(1); // 1: Biased Training, 2: Testing Bias, 3: Balancing, 4: Retesting/Done
  const [dogCount, setDogCount] = useState(8);
  const [catCount, setCatCount] = useState(1);
  const [training, setTraining] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [testResult, setTestResult] = useState('');
  const [testActive, setTestActive] = useState(null); // 'dog' or 'cat'

  const handleTrain = () => {
    setTraining(true);
    setFeedback('🤖 Training AI Classifier...');
    setTimeout(() => {
      setTraining(false);
      if (step === 1) {
        setStep(2);
        setFeedback('✅ Biased model trained! Try testing the model with Cat or Dog inputs.');
      } else if (step === 3) {
        setStep(4);
        setFeedback('✅ Balanced model trained! Let\'s test if the bias has been resolved.');
      }
    }, 2000);
  };

  const testModel = (petType) => {
    setTestActive(petType);
    if (step === 2) {
      // Biased Model logic: Always predicts dog or high dog confidence
      if (petType === 'dog') {
        setTestResult('AI Prediction: 🐕 DOG (98% confidence)');
      } else {
        setTestResult('AI Prediction: 🐕 DOG (82% confidence) - WRONG! The model classified the cat as a dog!');
      }
    } else if (step === 4) {
      // Balanced Model logic: Correct classification
      if (petType === 'dog') {
        setTestResult('AI Prediction: 🐕 DOG (95% confidence)');
      } else {
        setTestResult('AI Prediction: 🐈 CAT (92% confidence) - CORRECT! The model classified the cat correctly.');
      }
    }
  };

  const proceedToBalancing = () => {
    setStep(3);
    setFeedback('👉 Add Cats to the dataset to match the number of Dogs.');
  };

  const addCat = () => {
    if (catCount < 8) {
      setCatCount(catCount + 1);
    }
  };

  const removeCat = () => {
    if (catCount > 1) {
      setCatCount(catCount - 1);
    }
  };

  const resetActivity = () => {
    setStep(1);
    setDogCount(8);
    setCatCount(1);
    setFeedback('');
    setTestResult('');
    setTestActive(null);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>⚖️ Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Training Pool */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Training Dataset Pool</h2>
          <p className={styles.panelSubtitle}>See the collection of pets used to train the AI model.</p>

          <div className={styles.datasetGrid}>
            <div className={styles.datasetClass}>
              <h3>🐕 Dogs Class ({dogCount} items)</h3>
              <div className={styles.petItems}>
                {Array.from({ length: dogCount }).map((_, idx) => (
                  <span key={idx} className={styles.petEmoji}>🐕</span>
                ))}
              </div>
            </div>

            <div className={styles.datasetClass}>
              <h3>🐈 Cats Class ({catCount} items)</h3>
              <div className={styles.petItems}>
                {Array.from({ length: catCount }).map((_, idx) => (
                  <span key={idx} className={styles.petEmoji}>🐈</span>
                ))}
              </div>
              {step === 3 && (
                <div className={styles.editorControls}>
                  <button className={styles.btnSmall} onClick={addCat}>➕ Add Cat</button>
                  <button className={styles.btnSmall} onClick={removeCat}>➖ Remove Cat</button>
                </div>
              )}
            </div>
          </div>

          <div className={styles.actions}>
            {(step === 1 || step === 3) && (
              <button className={styles.btnPrimary} onClick={handleTrain} disabled={training}>
                {training ? 'Training...' : '🤖 Train AI Model'}
              </button>
            )}
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset Activity 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        {/* Right Side: Testing Bench */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧪 Model Diagnostics</h2>
          <p className={styles.panelSubtitle}>Run tests on your trained models to check for bias.</p>

          {(step === 1 || step === 3) ? (
            <div className={styles.emptyDiagnostics}>
              <p>📭 Train the model on the left to start diagnostic test bench.</p>
            </div>
          ) : (
            <div className={styles.diagnosticsActive}>
              <h3>Test Inputs:</h3>
              <div className={styles.testButtons}>
                <button className={styles.testBtn} onClick={() => testModel('dog')}>
                  Test with 🐕 Dog
                </button>
                <button className={styles.testBtn} onClick={() => testModel('cat')}>
                  Test with 🐈 Cat
                </button>
              </div>

              {testResult && (
                <div className={`${styles.resultCard} ${testResult.includes('WRONG') ? styles.resultErr : styles.resultSuccess}`}>
                  <p>{testResult}</p>
                </div>
              )}

              {step === 2 && testResult.includes('WRONG') && (
                <div className={styles.explainBox}>
                  <h4>⚠️ Bias Analysis:</h4>
                  <p>
                    Because the dataset had **8 Dogs** but only **1 Cat**, the AI assumed everything is a Dog.
                    This is called **Representation Bias** due to dataset imbalance.
                  </p>
                  <button className={styles.btnPrimary} onClick={proceedToBalancing}>
                    🛠️ Fix Dataset Imbalance
                  </button>
                </div>
              )}

              {step === 4 && testActive === 'cat' && testResult.includes('CORRECT') && (
                <div className={styles.explainBoxSuccess}>
                  <h4>🎉 Bias Resolved!</h4>
                  <p>
                    By balancing the dataset (8 Dogs and 8 Cats), the neural network successfully learned features for both classes, removing the unfair bias!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Algorithmic Bias** occurs when a machine learning model makes unfair or inaccurate predictions because the training dataset is unbalanced or lacks representation.
            To build fair AI systems, developers must audit their training data to ensure all classes and demographics are equally represented!
          </p>
        </div>
      </footer>
    </div>
  );
}
