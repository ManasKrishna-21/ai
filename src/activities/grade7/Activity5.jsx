import React, { useState } from 'react';
import config from './Activity5.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity5.module.css';

export default function Activity5() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '92') {
      setFeedback('🎉 Correct! You fetched Bob\'s grades list and extracted the score at index 1 (92) successfully!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you access Bob's list and print the second element (index 1).`);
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
        <div className={styles.badge}>🖥️ Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Your Mission</h2>
          <p className={styles.panelSubtitle}>Extract Bob's midterm grade from the nested dataset:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a dictionary named <code>grades</code>.</li>
              <li>Keys are student names, and values are lists of three test scores.</li>
              <li>Extract and print the <strong>second</strong> score of <code>"Bob"</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Nested Structure Indexing:</h4>
            <p>
              To access values in a nested structure:
            </p>
            <pre><code>{`# 1. Access the dictionary key:
scores = grades["StudentName"]

# 2. Access the list element by index:
val = scores[1]  # Second element

# Combined short syntax:
print(grades["StudentName"][1])`}</code></pre>
            <p className={styles.note}>
              Remember: Lists in Python are 0-indexed! The first item is at <code>[0]</code>, and the second is at <code>[1]</code>.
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
          <p className={styles.panelSubtitle}>Write your nested indexing code below.</p>

          <PythonConsole
            initialCode={`grades = {\n    "Alice": [85, 88, 90],\n    "Bob": [78, 92, 85],\n    "Charlie": [95, 90, 89]\n}\n\n# Extract and print Bob's second score (92) below\n`}
            expectedOutputs={['92']}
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
            Data Science relies heavily on nested structures.
            Dictionaries map labels (like column headers or keys) to lists representing records (rows).
            Understanding how to query specific cells by mixing dictionary keys and list index indices is a fundamental data manipulation skill!
          </p>
        </div>
      </footer>
    </div>
  );
}
