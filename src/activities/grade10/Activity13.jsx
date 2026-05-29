import React, { useState } from 'react';
import config from './Activity13.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity13.module.css';

export default function Activity13() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const initialCode = `def run_rnn(inputs, h_init, w_in, w_rec, bias):
    # TODO: Write a loop that processes each input 'x' in 'inputs', updating the hidden state 'h'
    h = h_init
    
    return h
`;

  const validationCode = `
# Validation check script
try:
    # inputs = [1.0, 2.0], h_init = 0.0, w_in = 0.5, w_rec = 0.2, bias = -0.1
    # Step 1: h = max(0, 1.0 * 0.5 + 0 * 0.2 - 0.1) = 0.4
    # Step 2: h = max(0, 2.0 * 0.5 + 0.4 * 0.2 - 0.1) = max(0, 1.0 + 0.08 - 0.1) = 0.98
    res = run_rnn([1.0, 2.0], 0.0, 0.5, 0.2, -0.1)
    assert abs(res - 0.98) < 1e-5, f"Test failed: Expected 0.98, got {res}"
    print("VERIFICATION_SUCCESS")
except AssertionError as e:
    print(f"AssertionError: {e}")
except Exception as e:
    print(f"Error: {e}")
`;

  const handleOutput = (output) => {
    if (output.includes('VERIFICATION_SUCCESS')) {
      setFeedback('🎉 Code validated! Your RNN cell updates the hidden state recursively, preserving memory traces of past input values across sequential time cycles.');
      setCompleted(true);
    } else {
      const errorMsg = output.split('\n').filter(line => line.includes('Error') || line.includes('failed')).join('\n');
      setFeedback(errorMsg ? `❌ ${errorMsg}` : '❌ Validation failed. Verify that your loop updates the state using both input values and the prior state.');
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
          <h2 className={styles.panelTitle}>💻 Python RNN Console</h2>
          <p className={styles.panelSubtitle}>Code the recurrent step equations in sandboxed Pyodide:</p>

          <PythonConsole
            initialCode={initialCode}
            validationCode={validationCode}
            onOutput={handleOutput}
            completed={completed}
          />
        </div>

        {/* Right Panel: Walkthrough */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 RNN Recurrent Cells</h2>
          <p className={styles.panelSubtitle}>State updates over sequence cycles:</p>

          <div className={styles.formulaCard}>
            <div className={styles.mathBlock}>
              <code>h_next = max(0, (x × w_in) + (h_prev × w_rec) + bias)</code>
            </div>
          </div>

          <div className={styles.explanations}>
            <h4>Instructions:</h4>
            <ul className={styles.rulesList}>
              <li>Initialize <code>h</code> to the starting state <code>h_init</code>.</li>
              <li>Loop through every input element <code>x</code> inside the <code>inputs</code> array.</li>
              <li>At each step, calculate the sum of current input weighted value (<code>x * w_in</code>) plus the previous state weighted value (<code>h * w_rec</code>) plus <code>bias</code>.</li>
              <li>Apply ReLU: keep the calculated sum if positive, or reset to <code>0</code> if negative.</li>
              <li>Save this updated state into <code>h</code>, then return <code>h</code> after processing all items.</li>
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
            **Recurrent Neural Networks (RNNs)** introduce cyclical memory loops.
            By taking their prior hidden state as an additional input at the next step, recurrent nodes construct memory, which is essential for processing text sequences, spoken audio waves, and dynamic data streams.
          </p>
        </div>
      </footer>
    </div>
  );
}
