import React, { useState } from 'react';
import config from './Activity11.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity11.module.css';

export default function Activity11() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const initialCode = `def compute_neuron(inputs, weights, bias):
    # TODO: Calculate weighted sum plus bias, then apply ReLU activation
    pass
`;

  const validationCode = `
# Validation check script
try:
    # Test 1: output is negative (0.5 * 1.0) + (2.0 * -0.5) + 0.2 = 0.5 - 1.0 + 0.2 = -0.3. Clamped by ReLU to 0
    t1 = compute_neuron([0.5, 2.0], [1.0, -0.5], 0.2)
    assert t1 == 0, f"Test 1 failed: Expected 0, got {t1}"

    # Test 2: output is positive (0.8 * 0.5) + (1.0 * 0.6) - 0.2 = 0.4 + 0.6 - 0.2 = 0.8
    t2 = compute_neuron([0.8, 1.0], [0.5, 0.6], -0.2)
    assert abs(t2 - 0.8) < 1e-5, f"Test 2 failed: Expected 0.8, got {t2}"

    print("VERIFICATION_SUCCESS")
except AssertionError as e:
    print(f"AssertionError: {e}")
except Exception as e:
    print(f"Error: {e}")
`;

  const handleOutput = (output) => {
    if (output.includes('VERIFICATION_SUCCESS')) {
      setFeedback('🎉 Code validated! Your compute_neuron function accurately performs weighted summations and clamps negative coordinates using ReLU activation logic.');
      setCompleted(true);
    } else {
      const errorMsg = output.split('\n').filter(line => line.includes('Error') || line.includes('failed')).join('\n');
      setFeedback(errorMsg ? `❌ ${errorMsg}` : '❌ Validation failed. Verify your logic loops, variable types, and ReLU threshold clauses.');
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
          <h2 className={styles.panelTitle}>💻 Python Neuron Editor</h2>
          <p className={styles.panelSubtitle}>Complete the function body logic in sandboxed Pyodide:</p>

          <PythonConsole
            initialCode={initialCode}
            validationCode={validationCode}
            onOutput={handleOutput}
            completed={completed}
          />
        </div>

        {/* Right Panel: Mechanics walkthrough */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Single-Neuron Formulas</h2>
          <p className={styles.panelSubtitle}>Logical breakdown of the program targets:</p>

          <div className={styles.formulaCard}>
            <div className={styles.mathBlock}>
              <code>Weighted Sum = (x₁ · w₁) + (x₂ · w₂) + bias</code>
            </div>
            <div className={styles.mathBlock}>
              <code>ReLU(y) = max(0, y)</code>
            </div>
          </div>

          <div className={styles.explanations}>
            <h4>Instructions:</h4>
            <ul className={styles.rulesList}>
              <li>Initialize a sum accumulator at 0.0.</li>
              <li>Iterate or zip inputs and weights together, multiplying respective indices.</li>
              <li>Add the bias offset to your sum accumulator.</li>
              <li>Return 0.0 if the accumulator is less than 0, otherwise return the accumulator.</li>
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
            **Dot Product Calculations** are the primary arithmetic operation inside artificial neural networks.
            By calculating input-weight vector products and gating outputs with threshold activations (ReLU), python models filter noise out of information networks.
          </p>
        </div>
      </footer>
    </div>
  );
}
