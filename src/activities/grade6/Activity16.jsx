import React, { useState } from 'react';
import config from './Activity16.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity16.module.css';

export default function Activity16() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const lines = stdout.trim().split('\n').map(l => l.trim());
    const isMatching = lines.length === 5 &&
      lines[0] === '0' &&
      lines[1] === '1' &&
      lines[2] === '2' &&
      lines[3] === '3' &&
      lines[4] === '4';

    if (isCorrect && isMatching) {
      setFeedback('🎉 Success! You created a count-controlled for loop using range(5) successfully!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect output. Ensure you iterate range(5) and print the index variable inside the loop.');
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
          <p className={styles.panelSubtitle}>Create a count-controlled loop using the range function:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Write a <code>for</code> loop.</li>
              <li>Use the loop variable name <code>i</code>.</li>
              <li>Set it to loop over <code>range(5)</code>.</li>
              <li>Inside the loop, print the value of <code>i</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Loop Range Rules:</h4>
            <p>
              In Python, <code>range(N)</code> starts counting at <code>0</code> and stops one element before the end:
            </p>
            <pre><code>{`# Generates numbers: 0, 1, 2, 3, 4
range(5)

# Generates numbers: 1, 2, 3, 4, 5
range(1, 6)`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your range loop code below.</p>

          <PythonConsole
            initialCode={`# Write your for loop below\n`}
            expectedOutputs={['0', '1', '2', '3', '4']}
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
            A **For Loop** is a loop that repeats a block of code for a specific number of times.
            The built-in <code>range(N)</code> function creates an iterable sequence of numbers from <code>0</code> up to <code>N-1</code>.
            Because it starts at 0, the total count of numbers in the sequence is exactly equal to the argument `N`!
          </p>
        </div>
      </footer>
    </div>
  );
}
