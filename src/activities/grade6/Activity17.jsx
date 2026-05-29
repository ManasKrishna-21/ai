import React, { useState } from 'react';
import config from './Activity17.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity17.module.css';

export default function Activity17() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const lines = stdout.trim().split('\n').map(l => l.trim());
    const isMatching = lines.length === 3 &&
      lines[0] === 'Alice' &&
      lines[1] === 'Bob' &&
      lines[2] === 'Charlie';

    if (isCorrect && isMatching) {
      setFeedback('🎉 Success! You iterated over the list of names and printed each one correctly!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect. Ensure you use for name in names: and print(name) inside the loop body.');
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
          <p className={styles.panelSubtitle}>Iterate through a collection of student names:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a list variable: <code>names = ["Alice", "Bob", "Charlie"]</code>.</li>
              <li>Write a <code>for</code> loop to iterate directly over each item in the <code>names</code> list.</li>
              <li>Inside the loop, print each name to the console.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 List Iteration:</h4>
            <p>
              In Python, lists are ordered collections of items enclosed in square brackets <code>[ ]</code>.
              Unlike loops using <code>range()</code>, you can loop directly over lists:
            </p>
            <pre><code>{`for name in names:
    print(name)`}</code></pre>
            <p className={styles.note}>
              The loop variable (like <code>name</code>) takes on the value of each element in the list one by one!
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
          <p className={styles.panelSubtitle}>Write your list iteration loop below.</p>

          <PythonConsole
            initialCode={`names = ["Alice", "Bob", "Charlie"]\n# Write your loop here to print each name\n`}
            expectedOutputs={['Alice', 'Bob', 'Charlie']}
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
            A **List** is a container that stores a collection of items in a specific order.
            **List Iteration** is the process of accessing each item in a list sequentially.
            In Python, the <code>for item in list:</code> syntax automatically assigns each sequential list value to your loop variable during each iteration!
          </p>
        </div>
      </footer>
    </div>
  );
}
