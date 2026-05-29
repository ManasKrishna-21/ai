import React, { useState } from 'react';
import config from './Activity15.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity15.module.css';

export default function Activity15() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const lines = stdout.trim().split('\n').map(l => l.trim());
    const isMatching = lines.length === 5 &&
      lines[0] === '1' &&
      lines[1] === '2' &&
      lines[2] === '3' &&
      lines[3] === '4' &&
      lines[4] === '5';

    if (isCorrect && isMatching) {
      setFeedback('🎉 Correct! You successfully created a while loop that increments the count and prints 1 through 5!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect output. Ensure you print each number (1 to 5) on a new line and remember to increment count inside the loop.');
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
          <p className={styles.panelSubtitle}>Create a looping counter program:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Start with <code>count = 1</code>.</li>
              <li>Write a <code>while</code> loop that runs as long as <code>count &lt;= 5</code>.</li>
              <li>Inside the loop, print the value of <code>count</code>.</li>
              <li>Increment the value of <code>count</code> by 1 (<code>count = count + 1</code> or <code>count += 1</code>).</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Infinite Loops Danger!</h4>
            <p>
              If you forget to increment the <code>count</code> variable inside the loop, the condition (<code>count &lt;= 5</code>) will always remain True (1 will always be &lt;= 5).
              The loop will run forever, crashing your browser tab!
              Always make sure your loops have an exit strategy!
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
          <p className={styles.panelSubtitle}>Write your while loop code below.</p>

          <PythonConsole
            initialCode={`count = 1\n# Write your while loop below\n`}
            expectedOutputs={['1', '2', '3', '4', '5']}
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
            A **While Loop** continually repeats a block of code as long as its evaluation condition remains True.
            An **Iteration** is a single pass through the loop block.
            To prevent **Infinite Loops**, there must be a statement inside the loop that eventually causes the condition to evaluate to False!
          </p>
        </div>
      </footer>
    </div>
  );
}
