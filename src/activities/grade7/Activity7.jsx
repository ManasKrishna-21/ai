import React, { useState } from 'react';
import config from './Activity7.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity7.module.css';

export default function Activity7() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    // Check if Bob and Charlie were removed, and Alice, David, Emma remain
    if (stdout.includes('Alice') && stdout.includes('David') && stdout.includes('Emma') && !stdout.includes('Bob') && !stdout.includes('Charlie')) {
      setFeedback('🎉 Fantastic! You correctly identified missing rows using dropna() and returned a cleaned DataFrame!');
      setCompleted(true);
    } else {
      setFeedback('❌ Try again. Make sure you load the dirty dataset, call df.dropna() to remove rows containing NaN, and print the resulting clean DataFrame.');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setCompleted(false);
    setFeedback('');
  };

  const preRunCode = `
import pandas as pd
csv_data = """Name,Age,Score
Alice,12.0,85.0
Bob,,92.0
Charlie,12.0,
David,11.0,88.0
Emma,13.0,95.0"""
with open("dirty_data.csv", "w") as f:
    f.write(csv_data)
`;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🖥️ Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧼 Cleaning Messy Data</h2>
          <p className={styles.panelSubtitle}>Real-world data has empty/null spaces, which Pandas labels as <strong>NaN</strong> (Not a Number):</p>

          <div className={styles.dirtyPreview}>
            <div className={styles.previewHeader}>📄 dirty_data.csv</div>
            <table className={styles.previewTable}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Alice</td>
                  <td>12.0</td>
                  <td>85.0</td>
                </tr>
                <tr className={styles.rowDirty}>
                  <td>Bob</td>
                  <td><span className={styles.nanBadge}>NaN (Missing)</span></td>
                  <td>92.0</td>
                </tr>
                <tr className={styles.rowDirty}>
                  <td>Charlie</td>
                  <td>12.0</td>
                  <td><span className={styles.nanBadge}>NaN (Missing)</span></td>
                </tr>
                <tr>
                  <td>David</td>
                  <td>11.0</td>
                  <td>88.0</td>
                </tr>
                <tr>
                  <td>Emma</td>
                  <td>13.0</td>
                  <td>95.0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.instructionsCard}>
            <h4>🚀 Mission Instructions:</h4>
            <ol>
              <li>Load <code>"dirty_data.csv"</code> into a DataFrame named <code>df</code> using Pandas.</li>
              <li>Filter out all rows containing missing entries using <code>df.dropna()</code>.</li>
              <li>Print the clean DataFrame to verify that Bob and Charlie are removed!</li>
            </ol>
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

        {/* Console Workspace */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Python Preprocessing Workspace</h2>
          <p className={styles.panelSubtitle}>Write Python code to drop missing NaN rows below.</p>

          <PythonConsole
            initialCode={`import pandas as pd\n\n# 1. Load dirty_data.csv\ndf = pd.read_csv("dirty_data.csv")\n\n# 2. Drop rows with missing values and store in clean_df\n\n\n# 3. Print clean_df\n`}
            preRunCode={preRunCode}
            expectedOutputs={['Alice', 'David', 'Emma']}
            onVerify={handleVerify}
            placeholder="# Enter your data cleaning code here..."
            packages={['pandas']}
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Feeding raw datasets with missing values (NaN) to ML algorithms will cause code errors or severely skew the trained weights.
            We clean data by either:
            1. **Dropping rows** (using <code>dropna()</code>) - best if we have lots of data and only a few rows are corrupted.
            2. **Imputation** (using <code>fillna()</code>) - replacing empty cells with the column's average value, ensuring we preserve the rest of the row's details!
          </p>
        </div>
      </footer>
    </div>
  );
}
