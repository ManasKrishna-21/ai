import React, { useState } from 'react';
import config from './Activity12.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity12.module.css';

export default function Activity12() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === 'Pass') {
      setFeedback('🎉 Correct! Your program evaluated that 85 >= 50 and printed "Pass"!');
      setCompleted(true);
    } else if (trimmed === 'Fail') {
      setFeedback('❌ Error: Your program outputted "Fail". Check your comparison operator logic (it should be >=, not <=).');
      setCompleted(false);
    } else {
      setFeedback('❌ Incorrect. Ensure you write "if score >= 50:" and print "Pass", else print "Fail".');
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
          <p className={styles.panelSubtitle}>Create a test score grading script:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given a variable: <code>score = 85</code>.</li>
              <li>Check if <code>score</code> is greater than or equal to <code>50</code>.</li>
              <li>If the condition is True, print <code>"Pass"</code>.</li>
              <li>Otherwise, print <code>"Fail"</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Syntax Guidelines:</h4>
            <ul>
              <li>Always put a colon (<code>:</code>) at the end of the <code>if</code> and <code>else</code> lines.</li>
              <li>Indent the code blocks inside by 4 spaces.</li>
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
          <p className={styles.panelSubtitle}>Write your conditional if/else statement below.</p>

          <PythonConsole
            initialCode={`score = 85\n# Write your if/else logic below to check if score is greater than or equal to 50\n`}
            expectedOutputs={['Pass']}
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
            **Conditionals** allow programs to make decisions and execute different blocks of code depending on whether a statement is True or False.
            In Python, comparison operators like <code>&gt;=</code>, <code>&lt;=</code>, <code>==</code>, and <code>!=</code> are used to evaluate relations.
            Indentation is used to define the block scope for each conditional branch!
          </p>
        </div>
      </footer>
    </div>
  );
}
