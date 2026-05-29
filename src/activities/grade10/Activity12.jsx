import React, { useState } from 'react';
import config from './Activity12.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity12.module.css';

export default function Activity12() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const initialCode = `def train_weight(weight, gradient, lr, epochs):
    # TODO: Write a loop that runs for 'epochs' times, updating 'weight' using the gradient step formula
    pass
`;

  const validationCode = `
# Validation check script
try:
    # 1.0 - (10 * 0.1 * 0.5) = 1.0 - 0.5 = 0.5
    w_opt = train_weight(1.0, 0.5, 0.1, 10)
    assert abs(w_opt - 0.5) < 1e-5, f"Test failed: Expected 0.5, got {w_opt}"
    print("VERIFICATION_SUCCESS")
except AssertionError as e:
    print(f"AssertionError: {e}")
except Exception as e:
    print(f"Error: {e}")
`;

  const handleOutput = (output) => {
    if (output.includes('VERIFICATION_SUCCESS')) {
      setFeedback('🎉 Code validated! Your loop successfully shifts parameter weights down gradient directions over multiple training iterations.');
      setCompleted(true);
    } else {
      const errorMsg = output.split('\n').filter(line => line.includes('Error') || line.includes('failed')).join('\n');
      setFeedback(errorMsg ? `❌ ${errorMsg}` : '❌ Validation failed. Check loop iteration counts and formula operator directions (subtract learning steps!).');
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🐍 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Python editor */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Python Optimization Console</h2>
          <p className={styles.panelSubtitle}>Code the descent update rules in sandboxed Pyodide:</p>

          <PythonConsole
            initialCode={initialCode}
            validationCode={validationCode}
            onOutput={handleOutput}
            completed={completed}
          />
        </div>

        {/* Right Panel: Walkthrough */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Step Formula Details</h2>
          <p className={styles.panelSubtitle}>Mathematical description of optimization steps:</p>

          <div className={styles.formulaCard}>
            <div className={styles.mathBlock}>
              <code>New Weight = Weight − (Learning Rate × Gradient)</code>
            </div>
          </div>

          <div className={styles.explanations}>
            <h4>Instructions:</h4>
            <ul className={styles.rulesList}>
              <li>Write a standard Python loop (e.g. <code>for _ in range(epochs):</code>).</li>
              <li>At each iteration, multiply the learning rate (<code>lr</code>) by the <code>gradient</code>.</li>
              <li>Subtract this product from the current <code>weight</code> to shift down the slope.</li>
              <li>Return the updated weight once the loop ends.</li>
            </ul>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Weight Optimization Steps** iteratively adjust connections in AI networks.
            By computing how errors change with respect to weights (cost gradients) and stepping away from positive errors, models converge towards optimal predictions.
          </p>
        </div>
      </footer>
    </div>
  );
}
