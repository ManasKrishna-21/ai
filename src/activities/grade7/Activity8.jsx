import React, { useState } from 'react';
import config from './Activity8.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity8.module.css';

export default function Activity8() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const hasMean = stdout.includes('89.33') || stdout.includes('89.3') || stdout.includes('89.333');
    const hasMax = stdout.includes('95');

    if (hasMean && hasMax) {
      setFeedback('🎉 Superb job! You successfully calculated the average score (89.33) and maximum score (95) using Pandas!');
      setCompleted(true);
    } else {
      setFeedback('❌ Almost! Make sure you print BOTH the mean and max scores of the "Score" column.');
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
Alice,12,85
David,11,88
Emma,13,95"""
with open("clean_students.csv", "w") as f:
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
          <h2 className={styles.panelTitle}>📊 Descriptive Statistics</h2>
          <p className={styles.panelSubtitle}>Pandas provides built-in statistical functions for numeric columns:</p>

          <div className={styles.datasetCard}>
            <h4>📄 clean_students.csv</h4>
            <ul>
              <li>Alice: <strong>85</strong></li>
              <li>David: <strong>88</strong></li>
              <li>Emma: <strong>95</strong></li>
            </ul>
          </div>

          <div className={styles.referenceCard}>
            <h4>💡 Statistics Code Cheat Sheet:</h4>
            <pre><code>{`# Get average (mean):
avg = df["ColumnName"].mean()

# Get highest value (maximum):
highest = df["ColumnName"].max()

# Get lowest value (minimum):
lowest = df["ColumnName"].min()

# Get standard deviation (spread):
spread = df["ColumnName"].std()`}</code></pre>
          </div>

          <div className={styles.instructionsCard}>
            <h4>🚀 Mission Instructions:</h4>
            <ol>
              <li>Load <code>"clean_students.csv"</code> using Pandas.</li>
              <li>Calculate the average of the <code>"Score"</code> column and print it.</li>
              <li>Calculate the maximum of the <code>"Score"</code> column and print it.</li>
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

        {/* Python Console */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Python Statistics Workspace</h2>
          <p className={styles.panelSubtitle}>Compute scores using mean() and max() methods.</p>

          <PythonConsole
            initialCode={`import pandas as pd\n\n# 1. Load clean_students.csv\ndf = pd.read_csv("clean_students.csv")\n\n# 2. Compute and print the average score\navg_score = df["Score"].mean()\nprint("Average:", avg_score)\n\n# 3. Compute and print the max score below\n`}
            preRunCode={preRunCode}
            expectedOutputs={['Average', '95']}
            onVerify={handleVerify}
            placeholder="# Write Python code here..."
            packages={['pandas']}
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Before training models, data scientists use **descriptive statistics** to understand the range, center, and dispersion of features.
            For instance, knowing that the average score is 89.33 helps set a baseline expectation, and identifying outlier extremes (min/max) helps detect potential data entry issues or sample skew!
          </p>
        </div>
      </footer>
    </div>
  );
}
