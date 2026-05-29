import React, { useState } from 'react';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

export default function Activity2() {
  const [userVal, setUserVal] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Live sliders for playground exploration
  const [w1, setW1] = useState(0.5);
  const [w2, setW2] = useState(1.0);
  const [bias, setBias] = useState(-0.2);

  const x1 = 0.8;
  const x2 = 0.4;

  const currentResult = parseFloat((x1 * w1 + x2 * w2 + bias).toFixed(2));

  const handleVerify = () => {
    const numVal = parseFloat(userVal);
    if (numVal === 0.6) {
      setFeedback('🎉 Math check successful! (0.8 * 0.5) + (0.4 * 1.0) - 0.2 = 0.6. This weighted sum (the dot product) represents the linear output of a node before activation is applied!');
      setCompleted(true);
    } else {
      setFeedback('❌ Summation calculation mismatch. Check the parameters: Input1=0.8, W1=0.5; Input2=0.4, W2=1.0; Bias=-0.2. Multiply pairs, add together, then subtract 0.2!');
    }
  };

  const resetActivity = () => {
    setUserVal('');
    setFeedback('');
    setCompleted(false);
    setW1(0.5);
    setW2(1.0);
    setBias(-0.2);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🔢 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Neuron math calculator */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚡ Interactive Neuron Math</h2>
          <p className={styles.panelSubtitle}>Calculate output for target: <strong>X₁=0.8, W₁=0.5; X₂=0.4, W₂=1.0; Bias=-0.2</strong></p>

          <div className={styles.neuronGraphic}>
            <div className={styles.inputsColumn}>
              <div className={styles.inputItem}>
                <span className={styles.nodeVal}>X₁ = 0.8</span>
                <span className={styles.arrowLine}>→ [W₁: {w1}] →</span>
              </div>
              <div className={styles.inputItem}>
                <span className={styles.nodeVal}>X₂ = 0.4</span>
                <span className={styles.arrowLine}>→ [W₂: {w2}] →</span>
              </div>
            </div>

            <div className={styles.summationNode}>
              <div className={styles.nodeSymbol}>∑</div>
              <div className={styles.nodeBias}>Bias: {bias}</div>
            </div>

            <div className={styles.outputColumn}>
              <span className={styles.arrowLine}>→</span>
              <div className={styles.outputNode}>
                <strong>Output:</strong>
                <code>{currentResult}</code>
              </div>
            </div>
          </div>

          <div className={styles.slidersGrid}>
            <div className={styles.sliderRow}>
              <span>W₁ Slider:</span>
              <input type="range" min="0" max="2" step="0.1" value={w1} onChange={(e) => setW1(parseFloat(e.target.value))} className={styles.slider} disabled={completed} />
            </div>
            <div className={styles.sliderRow}>
              <span>W₂ Slider:</span>
              <input type="range" min="0" max="2" step="0.1" value={w2} onChange={(e) => setW2(parseFloat(e.target.value))} className={styles.slider} disabled={completed} />
            </div>
            <div className={styles.sliderRow}>
              <span>Bias Slider:</span>
              <input type="range" min="-1" max="1" step="0.1" value={bias} onChange={(e) => setBias(parseFloat(e.target.value))} className={styles.slider} disabled={completed} />
            </div>
          </div>
        </div>

        {/* Right Panel: Verification */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Math Submission Verification</h2>
          <p className={styles.panelSubtitle}>Compute the formula values and submit below:</p>

          <div className={styles.submitBox}>
            <div className={styles.formulaDisplay}>
              <code>Output = (0.8 × W₁) + (0.4 × W₂) + Bias</code>
            </div>

            <div className={styles.inputForm}>
              <span>Enter target output (for W₁=0.5, W₂=1.0, Bias=-0.2):</span>
              <input
                type="number"
                step="0.01"
                value={userVal}
                onChange={(e) => setUserVal(e.target.value)}
                placeholder="0.0"
                className={styles.numInput}
                disabled={completed}
              />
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
                🔬 Submit Summation Output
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
            **Neuron Summation** calculates a weighted combination of inputs plus an offset bias:
            <code>y = ∑ (x_i * w_i) + b</code>.
            By tuning connection weights (w) and biases (b), neural nodes selectively filter signals, passing high values when target features match inputs.
          </p>
        </div>
      </footer>
    </div>
  );
}
