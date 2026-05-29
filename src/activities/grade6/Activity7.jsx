import React, { useState } from 'react';
import config from './Activity7.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity7.module.css';

export default function Activity7() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    // We want to verify that "100" is printed. We also want to check that they didn't just print "my_score" literal text.
    if (isCorrect && stdout.trim() === '100') {
      setFeedback('🎉 Success! You declared the my_score variable, assigned it 100, and printed its value correctly!');
      setCompleted(true);
    } else if (stdout.toLowerCase().includes('my_score')) {
      setFeedback('❌ Error: You printed the literal word "my_score" instead of the value inside it. Remove quotes: print(my_score).');
      setCompleted(false);
    } else {
      setFeedback('❌ Incorrect. Make sure you set my_score = 100 and then write print(my_score).');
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
          <p className={styles.panelSubtitle}>Create a dynamic variable assignment script:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Create a variable named <code>my_score</code>.</li>
              <li>Assign it the integer value <code>100</code>.</li>
              <li>Print the variable using <code>print(my_score)</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Key Insight:</h4>
            <p>
              Compare the two statements below:
            </p>
            <pre><code>{`# Prints the literal text word
print("my_score")

# Prints the value inside my_score (100)
print(my_score)`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your variable assignment code below.</p>

          <PythonConsole
            initialCode={`# Declare my_score and set it to 100\n\n# Print the value of my_score below\n`}
            expectedOutputs={['100']}
            onVerify={handleVerify}
            placeholder="# my_score = ..."
          />
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            In Python, the single equals sign (<code>=</code>) is the **assignment operator**.
            It takes whatever value is on the right-hand side and binds/stores it under the name on the left-hand side.
            Once stored, referring to the variable name (without quotes) fetches the stored value from memory!
          </p>
        </div>
      </footer>
    </div>
  );
}
