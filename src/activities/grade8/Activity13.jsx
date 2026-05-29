import React, { useState } from 'react';
import config from './Activity13.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity13.module.css';

export default function Activity13() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '[1, 2, 0]') {
      setFeedback('🎉 Incredible! The output vector matches [1, 2, 0] perfectly. You successfully converted natural language text tokens into a numerical frequency vector using Python loops!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you loop through the vocab words, count their occurrences in the tokens list, and print the resulting vector list.`);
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
        <div className={styles.badge}>🖥️ Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Vector Accumulator Mission</h2>
          <p className={styles.panelSubtitle}>Complete the Python script to align term occurrences to the vocabulary indices:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Initialize an empty list named <code>vector</code>.</li>
              <li>Iterate through each word in the <code>vocab</code> list.</li>
              <li>Count occurrences of that word in the <code>tokens</code> list using <code>tokens.count(word)</code>.</li>
              <li>Append the count to your <code>vector</code> list.</li>
              <li>Print the final vector.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Counting list elements in Python:</h4>
            <pre><code>{`# To count elements in a list:
items = ["apple", "apple", "pear"]
count = items.count("apple")  # returns 2`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your vector mapping script below:</p>

          <PythonConsole
            initialCode={`vocab = ["robot", "clean", "desk"]\ntokens = ["clean", "robot", "clean"]\n\n# Loop vocab, count occurrences in tokens, append to vector, and print result\n`}
            expectedOutputs={['[1, 2, 0]']}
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
            Vectorization transforms text representations into structured inputs that machine learning classifiers accept.
            By iterating through a static vocabulary array and measuring token frequencies, programmers build fixed-width numerical vectors suitable for distance calculations and model training.
          </p>
        </div>
      </footer>
    </div>
  );
}
