import React, { useState } from 'react';
import config from './Activity21.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity21.module.css';

export default function Activity21() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    // Expected output: 88.0 (the mean of 85, 90, 80, 97 is 352 / 4 = 88.0)
    if (isCorrect && (trimmed === '88.0' || trimmed.startsWith('88'))) {
      setFeedback('🎉 Outstanding work! You computed the dataset column average (88.0) using Pandas .mean() successfully!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect. Ensure you select df["Score"], call the .mean() function on it, and print the output.');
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
          <p className={styles.panelSubtitle}>Compute column statistics on a student gradebook:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a DataFrame <code>df</code> with student <code>"Name"</code> and <code>"Score"</code> columns.</li>
              <li>Isolate the <code>"Score"</code> column.</li>
              <li>Calculate the average score using the <code>.mean()</code> function.</li>
              <li>Print the calculated mean value to the console!</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Descriptive Statistics:</h4>
            <p>
              In Pandas, series columns support mathematical methods:
            </p>
            <ul>
              <li><code>df["Col"].mean()</code>: calculates the average.</li>
              <li><code>df["Col"].sum()</code>: calculates total addition.</li>
              <li><code>df["Col"].max()</code>: finds the largest value.</li>
            </ul>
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
          <p className={styles.panelSubtitle}>Select the Score column, calculate the mean, and output the result below.</p>

          <PythonConsole
            initialCode={`import pandas as pd\n\ndata = {\n    "Name": ["Alice", "Bob", "Charlie", "David"],\n    "Score": [85, 90, 80, 97]\n}\ndf = pd.DataFrame(data)\n\n# Calculate and print the mean of the "Score" column below\n`}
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
            Pandas provides built-in statistical aggregation methods that allow us to summarize entire columns of numeric values instantly.
            The <code>.mean()</code> method calculates the arithmetic mean of a Series.
            These helper functions are crucial for descriptive statistics and data science pipelines, handling missing data automatically!
          </p>
        </div>
      </footer>
    </div>
  );
}
