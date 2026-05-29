import React, { useState } from 'react';
import config from './Activity6.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity6.module.css';

export default function Activity6() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    if (stdout.includes('Alice') && stdout.includes('Bob') && stdout.includes('Charlie') && stdout.includes('Score')) {
      setFeedback('🎉 Outstanding! You imported Pandas, read the "students.csv" data, and printed the formatted DataFrame to the console!');
      setCompleted(true);
    } else {
      setFeedback('❌ Almost! Make sure you import pandas, load "students.csv" using pd.read_csv(), and print the dataframe.');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setCompleted(false);
    setFeedback('');
  };

  const preRunCode = `
csv_data = """Name,Age,Score
Alice,12,85
Bob,11,92
Charlie,12,90
David,11,88"""
with open("students.csv", "w") as f:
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
          <h2 className={styles.panelTitle}>📂 What is a CSV?</h2>
          <p className={styles.panelSubtitle}>CSV stands for <strong>Comma-Separated Values</strong>. It is a text-based format for storing tables:</p>

          <div className={styles.csvPreview}>
            <div className={styles.previewHeader}>📄 students.csv (Raw Plain Text)</div>
            <pre><code>{`Name,Age,Score
Alice,12,85
Bob,11,92
Charlie,12,90
David,11,88`}</code></pre>
          </div>

          <div className={styles.instructionsCard}>
            <h4>🚀 Mission Instructions:</h4>
            <ol>
              <li>Import the Pandas library as <code>pd</code>.</li>
              <li>Load the virtual file <code>"students.csv"</code> using <code>pd.read_csv("students.csv")</code> and store it in <code>df</code>.</li>
              <li>Print the dataframe using <code>print(df)</code>.</li>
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
          <h2 className={styles.panelTitle}>💻 Python Pandas Workspace</h2>
          <p className={styles.panelSubtitle}>Pandas is a third-party library, so Pyodide will load it first before execution.</p>

          <PythonConsole
            initialCode={`# 1. Import pandas as pd\n\n\n# 2. Read 'students.csv' into a DataFrame named df\n\n\n# 3. Print the DataFrame df\n\n`}
            preRunCode={preRunCode}
            expectedOutputs={['Alice', 'Bob', 'Score']}
            onVerify={handleVerify}
            placeholder="# Write pandas code here..."
            packages={['pandas']}
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            In data science, we rarely hardcode data.
            Instead, we load structured database exports like **CSVs** or Excel sheets.
            Pandas makes reading tables easy: the <code>pd.read_csv()</code> function parses rows and columns, converting them into a high-performance **DataFrame** structure with labeled axes!
          </p>
        </div>
      </footer>
    </div>
  );
}
