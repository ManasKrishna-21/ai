import React, { useState } from 'react';
import config from './Activity19.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity19.module.css';

export default function Activity19() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    const hasColumns = trimmed.includes('Name') && trimmed.includes('Age');
    const hasValues = trimmed.includes('Alice') && trimmed.includes('Bob') && trimmed.includes('Charlie');

    if (isCorrect && hasColumns && hasValues) {
      setFeedback('🎉 Awesome! You created your first 2D Pandas DataFrame from a dictionary and printed the tabular dataset!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect. Ensure you use df = pd.DataFrame(data) and print(df). Watch capitalization: DataFrame contains a capital D and capital F!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setCompleted(false);
    setFeedback('');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🖥️ Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Your Mission</h2>
          <p className={styles.panelSubtitle}>Build a student registry database table:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a dictionary named <code>data</code>.</li>
              <li>Create a Pandas DataFrame named <code>df</code> by passing <code>data</code> to <code>pd.DataFrame()</code>.</li>
              <li>Print the DataFrame using <code>print(df)</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Class Constructor Warning:</h4>
            <p>
              Python class constructors are case-sensitive.
              Ensure you write <strong><code>DataFrame</code></strong> with a capital <strong>D</strong> and capital <strong>F</strong>!
              Writing <code>dataframe</code> or <code>Dataframe</code> will result in an AttributeError.
            </p>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset Challenge 🔄
            </button>
          )}
        </div>

        {/* Python Sandbox */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Python Code Sandbox</h2>
          <p className={styles.panelSubtitle}>Create and output the DataFrame below.</p>

          <PythonConsole
            initialCode={`import pandas as pd\n\n# 1. Dictionary defined for you\ndata = {\n    "Name": ["Alice", "Bob", "Charlie"],\n    "Age": [12, 11, 12]\n}\n\n# 2. Construct the DataFrame and print it below\n`}
            packages={['pandas']}
            onVerify={handleVerify}
            placeholder="# Write your program here..."
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Pandas has two primary data structures:
            1. **Series**: A 1D array-like labeled sequence (like a single column).
            2. **DataFrame**: A 2D tabular data structure with columns and rows (like a spreadsheet).
            Constructing a DataFrame from a dictionary maps keys to column headers and list values to row sequences!
          </p>
        </div>
      </footer>
    </div>
  );
}
