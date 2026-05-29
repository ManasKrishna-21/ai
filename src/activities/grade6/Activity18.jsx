import React, { useState } from 'react';
import config from './Activity18.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity18.module.css';

export default function Activity18() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    // Validate that the output looks like a version number (e.g. "2.2.1" or "1.5.3")
    const isVersion = /^[0-9]+\.[0-9]+\.[0-9]+/.test(trimmed) || /^[0-9]+\.[0-9]+/.test(trimmed);

    if (isCorrect && isVersion) {
      setFeedback(`🎉 Success! You imported Pandas and successfully queried version: "${trimmed}"!`);
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect. Ensure you import pandas as pd and then print(pd.__version__).');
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
          <p className={styles.panelSubtitle}>Import and inspect the Pandas library:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Import the <code>pandas</code> package with the standard alias name <code>pd</code>.</li>
              <li>Print the version string of the package using the <code>__version__</code> attribute.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Syntax Tips:</h4>
            <ul>
              <li>To import a package with a shorter alias name, use:</li>
              <pre><code>import pandas as pd</code></pre>
              <li>To query a package version attribute, use:</li>
              <pre><code>print(pd.__version__)</code></pre>
              <li>Double underscores (<code>__</code>) are required on both sides of the word "version"!</li>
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
          <p className={styles.panelSubtitle}>Write your Pandas setup script below. (Loading Pandas may take 5-10 seconds on first load!)</p>

          <PythonConsole
            initialCode={`# Write your import statement below\n\n# Print the version below\n`}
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
            **Pandas** is an open-source Python library used for data manipulation and analysis.
            Its name is derived from "Panel Data" (an econometric term).
            By importing it <code>as pd</code>, we create a short alias, saving us from typing out "pandas" repeatedly in our code!
          </p>
        </div>
      </footer>
    </div>
  );
}
