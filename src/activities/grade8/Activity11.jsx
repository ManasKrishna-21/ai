import React, { useState } from 'react';
import config from './Activity11.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity11.module.css';

export default function Activity11() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    // Parse list representations in python output
    const cleanOutput = trimmed.replace(/'/g, '"');
    if (cleanOutput === '["robot", "cleaning", "desk"]') {
      setFeedback('🎉 Outstanding coding! You successfully normalized, tokenized, and filtered the sentence query to produce the clean semantic token array: ["robot", "cleaning", "desk"]!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you convert the sentence to lowercase, split it, filter out stopwords, and print the resulting list.`);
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
          <h2 className={styles.panelTitle}>🎯 Stopword Filtering Mission</h2>
          <p className={styles.panelSubtitle}>Complete the Python script to split the sentence and filter grammar filler words:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Convert <code>sentence</code> to lowercase using <code>.lower()</code>.</li>
              <li>Split it into individual words using <code>.split()</code>.</li>
              <li>Use a list comprehension to filter out words that are in <code>stopwords</code>.</li>
              <li>Print the final clean list of words.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 List Comprehensions in Python:</h4>
            <pre><code>{`# Filter items in a list:
words = ["hello", "world"]
cleaned = [w for w in words if w != "hello"]`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your list filtering program below:</p>

          <PythonConsole
            initialCode={`sentence = "the robot is cleaning a desk"\nstopwords = ["the", "is", "a"]\n\n# 1. Convert sentence to lowercase and split it\n# 2. Filter out words in the stopwords list\n# 3. Print the final cleaned list\n`}
            expectedOutputs={["['robot', 'cleaning', 'desk']", '["robot", "cleaning", "desk"]']}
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
            Writing text cleaners in Python forms the base of Natural Language Processing models.
            Converting sentences to lowercase normalizes terms so 'The' and 'the' match the same stopword filter list.
            List comprehensions provide an elegant, optimized way to filter items based on conditional states!
          </p>
        </div>
      </footer>
    </div>
  );
}
