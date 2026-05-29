import React, { useState } from 'react';
import config from './Activity20.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity20.module.css';

export default function Activity20() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    const hasNames = trimmed.includes('Alice') && trimmed.includes('Bob') && trimmed.includes('Charlie');
    // Ensure they only printed the Name column, meaning Age values (11, 12) are not in the main printed block
    // Note: pandas Series prints index (0, 1, 2) and Name, dtype. We check that "Age" column header is not present.
    const hasAgeHeader = trimmed.includes('Age');

    if (isCorrect && hasNames && !hasAgeHeader) {
      setFeedback('🎉 Success! You successfully sliced the "Name" column Series from the DataFrame and printed it!');
      setCompleted(true);
    } else if (hasAgeHeader) {
      setFeedback('❌ Error: You printed the entire DataFrame including the "Age" column. Select only the "Name" column: df["Name"].');
      setCompleted(false);
    } else {
      setFeedback('❌ Incorrect. Ensure you select the "Name" column and print it.');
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
          <p className={styles.panelSubtitle}>Extract column Series from a dataset:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a DataFrame <code>df</code> containing student details.</li>
              <li>Extract only the <code>"Name"</code> column.</li>
              <li>Print the extracted column using <code>print()</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Indexing Syntax:</h4>
            <p>
              To select a single column Series from a DataFrame, wrap the column title in quotes inside single square brackets:
            </p>
            <pre><code>{`names_only = df["Name"]
print(names_only)`}</code></pre>
            <p className={styles.note}>
              Note: Column selection is case-sensitive! Ensure you write <code>"Name"</code> exactly.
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
          <p className={styles.panelSubtitle}>Extract and output the Name column below.</p>

          <PythonConsole
            initialCode={`import pandas as pd\n\ndata = {\n    "Name": ["Alice", "Bob", "Charlie"],\n    "Age": [12, 11, 12]\n}\ndf = pd.DataFrame(data)\n\n# Select the "Name" column and print it below\n`}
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
            In Pandas, selecting a single column from a DataFrame returns a **Series**.
            We use square bracket index notation (<code>df['ColumnName']</code>) to perform this extraction.
            Selecting columns is the first step in cleaning data, discarding irrelevant features so we can focus on specific data attributes!
          </p>
        </div>
      </footer>
    </div>
  );
}
