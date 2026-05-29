import React, { useState } from 'react';
import config from './Activity10.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity10.module.css';

export default function Activity10() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    // Expected outputs: "6" and "PythonPythonPython" printed.
    const outputLines = stdout.trim().split('\n').map(l => l.trim());
    const has6 = outputLines.includes('6');
    const hasReplicated = outputLines.some(l => l.includes('PythonPythonPython'));

    if (isCorrect && has6 && hasReplicated) {
      setFeedback('🎉 Correct! You measured the word length (6) and replicated the word 3 times (PythonPythonPython) using operators!');
      setCompleted(true);
    } else {
      setFeedback('❌ Almost! Make sure you print the length of "Python" (which is 6) and the word repeated 3 times (PythonPythonPython).');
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
          <p className={styles.panelSubtitle}>Manipulate the string variable <code>word = "Python"</code>:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Measure and print the length of the string using the <code>len()</code> function.</li>
              <li>Replicate and print the word 3 times using string multiplication (<code>*</code>).</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 String operators cheat sheet:</h4>
            <ul>
              <li><code>len("abc")</code> returns the integer <code>3</code>.</li>
              <li><code>"Hi" * 3</code> returns <code>"HiHiHi"</code>.</li>
              <li>Indices start at <code>0</code>, so <code>"Python"[0]</code> is the character <code>"P"</code>!</li>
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
          <p className={styles.panelSubtitle}>Write your string manipulation code below.</p>

          <PythonConsole
            initialCode={`word = "Python"\n# 1. Print the length of word below\n\n# 2. Print word repeated 3 times below\n`}
            expectedOutputs={['6', 'PythonPythonPython']}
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
            In Python, **Strings** are sequences of characters.
            The built-in <code>len()</code> function takes a string as an argument and returns the count of its characters (including spaces and punctuation).
            String multiplication (repetition) takes a string and an integer `N`, creating a new string with the pattern repeated `N` times.
          </p>
        </div>
      </footer>
    </div>
  );
}
