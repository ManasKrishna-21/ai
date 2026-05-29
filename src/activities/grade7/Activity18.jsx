import React, { useState } from 'react';
import config from './Activity18.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity18.module.css';

export default function Activity18() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const hasRowTally = stdout.includes('4');
    const hasMean = stdout.includes('86') || stdout.includes('86.0');
    const hasAccuracy = stdout.includes('75') || stdout.includes('0.75') || stdout.includes('75.0');

    if (hasRowTally && hasMean && hasAccuracy) {
      setFeedback('🎉 Congratulations! You have successfully completed the Grade 7 Machine Learning Capstone Challenge! You loaded data, removed null records, computed summary statistics, and evaluated prediction accuracy in a single Python script!');
      setCompleted(true);
    } else {
      setFeedback('❌ Review your script output. Make sure you print the clean row count (4), average score (86.0), and accuracy (75.0% or 0.75).');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setCompleted(false);
    setFeedback('');
  };

  const preRunCode = `
import pandas as pd
csv_data = """ID,Score,Actual,Predicted
1,80.0,Yes,Yes
2,,No,No
3,90.0,Yes,No
4,85.0,No,No
5,89.0,Yes,Yes"""
with open("capstone_data.csv", "w") as f:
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
        {/* Left: Mission Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🏆 The Capstone Challenge</h2>
          <p className={styles.panelSubtitle}>Combine all your Grade 7 Python & Pandas skills to inspect, clean, and evaluate this dataset:</p>

          <div className={styles.fileCard}>
            <div className={styles.fileHeader}>📄 capstone_data.csv</div>
            <table className={styles.fileTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Score</th>
                  <th>Actual</th>
                  <th>Predicted</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>80.0</td><td>Yes</td><td>Yes</td></tr>
                <tr className={styles.rowDirty}><td>2</td><td><span className={styles.nanBadge}>NaN</span></td><td>No</td><td>No</td></tr>
                <tr><td>3</td><td>90.0</td><td>Yes</td><td>No</td></tr>
                <tr><td>4</td><td>85.0</td><td>No</td><td>No</td></tr>
                <tr><td>5</td><td>89.0</td><td>Yes</td><td>Yes</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.instructionsCard}>
            <h4>🚀 Mission Workflow:</h4>
            <ol>
              <li>Load <code>"capstone_data.csv"</code> using Pandas.</li>
              <li>Drop rows with missing cells using <code>dropna()</code>.</li>
              <li>Calculate and print the average (mean) of the <code>"Score"</code> column (Expected: <strong>86.0</strong>).</li>
              <li>Calculate prediction accuracy: count where the <code>"Actual"</code> column matches <code>"Predicted"</code>, divided by the total number of clean rows (Expected: <strong>0.75</strong> or <strong>75%</strong>).</li>
              <li>Print the clean row count, average score, and accuracy to the console!</li>
            </ol>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset Capstone Challenge 🔄
            </button>
          )}
        </div>

        {/* Right: Sandbox */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Capstone Python Console</h2>
          <p className={styles.panelSubtitle}>Write your end-to-end Python Pandas program below:</p>

          <PythonConsole
            initialCode={`import pandas as pd\n\n# 1. Load capstone_data.csv\ndf = pd.read_csv("capstone_data.csv")\n\n# 2. Drop NaN rows and save to clean_df\n\n\n# 3. Print the number of rows left (len(clean_df))\n\n\n# 4. Calculate and print the mean of the "Score" column\n\n\n# 5. Compute and print accuracy (Actual == Predicted matches / total rows)\n`}
            preRunCode={preRunCode}
            expectedOutputs={['4', '86', '75']}
            onVerify={handleVerify}
            placeholder="# Write your capstone code here..."
            packages={['pandas']}
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🏆</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            An end-to-end ML pipeline involves loading raw records, cleaning corrupted records (handling missing data), doing feature analysis (descriptive statistics), making predictions, and validating results (evaluating accuracy).
            You have successfully implemented all these core pipeline phases in Python. Excellent work!
          </p>
        </div>
      </footer>
    </div>
  );
}
