import React, { useState } from 'react';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

export default function Activity3() {
  const [activeFunc, setActiveFunc] = useState('relu'); // relu, sigmoid, step
  const [sigmoidAnswer, setSigmoidAnswer] = useState('');
  const [reluAnswer, setReluAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const [inputVal, setInputVal] = useState(0);

  // Compute live function outputs for user exploration slider
  const getOutput = (x, fn) => {
    if (fn === 'relu') {
      return x > 0 ? parseFloat(x.toFixed(2)) : 0;
    }
    if (fn === 'sigmoid') {
      return parseFloat((1 / (1 + Math.exp(-x))).toFixed(2));
    }
    if (fn === 'step') {
      return x >= 0 ? 1 : 0;
    }
    return 0;
  };

  // Generate SVG path coordinate strings for graph rendering
  const getSvgPath = (fn) => {
    let points = [];
    for (let x = -4; x <= 4; x += 0.2) {
      // Map domain [-4, 4] to SVG coords [10, 190]
      const svgX = 100 + x * 22.5;
      const yVal = getOutput(x, fn);
      // Map range [0, 1] to SVG coords [170, 30] for sigmoid/step, range [0, 4] for relu
      let svgY;
      if (fn === 'relu') {
        svgY = 150 - yVal * 30;
      } else {
        svgY = 150 - yVal * 100;
      }
      points.push(`${svgX},${svgY}`);
    }
    return `M ${points.join(' L ')}`;
  };

  const handleVerify = () => {
    if (sigmoidAnswer === '0.5' && reluAnswer === '0') {
      setFeedback('🎉 Activation criteria matched! Sigmoid(0) = 0.5 (perfect midpoint probability), and ReLU(-5) = 0 (clamps negative signals completely off). Non-linear activations allow networks to learn complex decision boundaries beyond simple lines!');
      setCompleted(true);
    } else {
      setFeedback('❌ Quiz answers incorrect. Remember: Sigmoid scales values between 0 and 1 (with 0 mapped exactly in the middle), and ReLU turns all negative values into exactly 0.');
    }
  };

  const resetActivity = () => {
    setSigmoidAnswer('');
    setReluAnswer('');
    setFeedback('');
    setCompleted(false);
    setInputVal(0);
    setActiveFunc('relu');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📈 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: SVG graph */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📊 Function Graph Plotter</h2>
            <div className={styles.tabs}>
              <button onClick={() => setActiveFunc('relu')} className={`${styles.tab} ${activeFunc === 'relu' ? styles.tabActive : ''}`} disabled={completed}>ReLU</button>
              <button onClick={() => setActiveFunc('sigmoid')} className={`${styles.tab} ${activeFunc === 'sigmoid' ? styles.tabActive : ''}`} disabled={completed}>Sigmoid</button>
              <button onClick={() => setActiveFunc('step')} className={`${styles.tab} ${activeFunc === 'step' ? styles.tabActive : ''}`} disabled={completed}>Binary Step</button>
            </div>
          </div>

          <div className={styles.graphBox}>
            <svg className={styles.svgCanvas} viewBox="0 0 200 200">
              {/* Grid lines */}
              <line x1="10" y1="150" x2="190" y2="150" stroke="#4b5563" strokeWidth="1" /> {/* X axis */}
              <line x1="100" y1="10" x2="100" y2="190" stroke="#4b5563" strokeWidth="1" /> {/* Y axis */}

              {/* Function curve */}
              <path
                d={getSvgPath(activeFunc)}
                fill="none"
                stroke="#fbbf24"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Current value dot tracker */}
              <circle
                cx={100 + inputVal * 22.5}
                cy={activeFunc === 'relu' ? (150 - getOutput(inputVal, activeFunc) * 30) : (150 - getOutput(inputVal, activeFunc) * 100)}
                r="6"
                fill="#10b981"
              />
            </svg>

            <div className={styles.sliderControl}>
              <div className={styles.sliderLabel}>
                <span>Input X: <strong>{inputVal.toFixed(1)}</strong></span>
                <span>Mapped Output Y: <strong>{getOutput(inputVal, activeFunc)}</strong></span>
              </div>
              <input
                type="range"
                min="-4"
                max="4"
                step="0.1"
                value={inputVal}
                onChange={(e) => setInputVal(parseFloat(e.target.value))}
                className={styles.slider}
                disabled={completed}
              />
            </div>
          </div>
        </div>

        {/* Right Panel: Quiz challenge */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Activation Function Quiz</h2>
          <p className={styles.panelSubtitle}>Answer the mathematical evaluation targets:</p>

          <div className={styles.quizBox}>
            <div className={styles.quizQuestion}>
              <span className={styles.questionText}>1. What is the value of <strong>Sigmoid(0)</strong>?</span>
              <div className={styles.options}>
                <label className={styles.optLabel}>
                  <input type="radio" name="sigmoid" value="0.0" checked={sigmoidAnswer === '0.0'} onChange={() => setSigmoidAnswer('0.0')} disabled={completed} />
                  <span>0.0</span>
                </label>
                <label className={styles.optLabel}>
                  <input type="radio" name="sigmoid" value="0.5" checked={sigmoidAnswer === '0.5'} onChange={() => setSigmoidAnswer('0.5')} disabled={completed} />
                  <span>0.5 (Midpoint)</span>
                </label>
                <label className={styles.optLabel}>
                  <input type="radio" name="sigmoid" value="1.0" checked={sigmoidAnswer === '1.0'} onChange={() => setSigmoidAnswer('1.0')} disabled={completed} />
                  <span>1.0</span>
                </label>
              </div>
            </div>

            <div className={styles.quizQuestion}>
              <span className={styles.questionText}>2. What is the value of <strong>ReLU(-5)</strong>?</span>
              <div className={styles.options}>
                <label className={styles.optLabel}>
                  <input type="radio" name="relu" value="-5" checked={reluAnswer === '-5'} onChange={() => setReluAnswer('-5')} disabled={completed} />
                  <span>-5 (Unchanged)</span>
                </label>
                <label className={styles.optLabel}>
                  <input type="radio" name="relu" value="0" checked={reluAnswer === '0'} onChange={() => setReluAnswer('0')} disabled={completed} />
                  <span>0 (Clamped)</span>
                </label>
                <label className={styles.optLabel}>
                  <input type="radio" name="relu" value="5" checked={reluAnswer === '5'} onChange={() => setReluAnswer('5')} disabled={completed} />
                  <span>5 (Inverted)</span>
                </label>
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
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Activation Quiz
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Lesson 🔄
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
            **Activation Functions** introduce non-linear relationships.
            Without them, stack layers only perform linear shifts (which simplifies back to a single flat equation).
            Functions like ReLU or Sigmoid warp inputs, allowing networks to learn patterns from complex curve spaces.
          </p>
        </div>
      </footer>
    </div>
  );
}
