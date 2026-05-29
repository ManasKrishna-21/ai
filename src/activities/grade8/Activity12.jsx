import React, { useState } from 'react';
import config from './Activity12.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity12.module.css';

export default function Activity12() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '0') {
      setFeedback('🎉 Perfect! The score is indeed 0 (2 + 1 - 3). You built a working lexicon-based classifier in Python! In real-world systems, this accumulator pattern runs across thousands of review tokens!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you loop through the tokens, add up their lexicon scores, and print the total.`);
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
          <h2 className={styles.panelTitle}>🎯 Lexicon Lookup Mission</h2>
          <p className={styles.panelSubtitle}>Complete the Python script to accumulate word weights from a dictionary mapping:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Create a <code>total_score</code> tracker starting at <code>0</code>.</li>
              <li>Write a <code>for</code> loop traversing through the <code>tokens</code> list.</li>
              <li>Access each word score using <code>lexicon.get(word, 0)</code> and add it to <code>total_score</code>.</li>
              <li>Print the final accumulated score.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Dictionary lookup with fallback:</h4>
            <pre><code>{`# To get a key value or return 0 if missing:
weight = lexicon.get("word", 0)`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your lexicon lookup code below:</p>

          <PythonConsole
            initialCode={`lexicon = {\n    "love": 2,\n    "fast": 1,\n    "good": 1,\n    "useless": -3\n}\ntokens = ["love", "fast", "useless"]\n\n# Initialize score, loop through tokens, accumulate weights, and print result\n`}
            expectedOutputs={['0']}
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
            Dictionary lookup systems allow quick $O(1)$ constant time retrievals of pre-calculated properties.
            By utilizing the `.get(key, fallback)` syntax, programmers prevent key error exceptions when a token is not in the classifier's lexicon, making loops robust and efficient!
          </p>
        </div>
      </footer>
    </div>
  );
}
