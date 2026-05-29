import React, { useState } from 'react';
import config from './Activity8.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity8.module.css';

export default function Activity8() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    // Check if the printed output is "Hello, Alex" (we mock input to return "Alex")
    if (stdout.trim().includes('Hello, Alex')) {
      setFeedback('🎉 Outstanding! Your script correctly prompts for input using input() and combines it to output "Hello, Alex"!');
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect output. Ensure you are using print("Hello, " + user_name) or print(f"Hello, {user_name}"). Make sure your spelling and punctuation are exact!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setCompleted(false);
    setFeedback('');
  };

  // We inject a mock input function so that when Pyodide runs input(), it returns "Alex" instead of throwing an interactive blocking error.
  const customCode = `
# We mock the input function to simulate a user typing "Alex"
def input(prompt=""):
    return "Alex"

# Write your code below:
# 1. Store input() in a variable named user_name
# 2. Print "Hello, " plus user_name
`;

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
          <p className={styles.panelSubtitle}>Create an interactive welcoming program:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Call the <code>input()</code> function and store its return value inside a variable named <code>user_name</code>.</li>
              <li>Print the string <code>"Hello, "</code> concatenated with <code>user_name</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 String Concatenation Tip:</h4>
            <p>
              You can join two strings in Python using the addition operator (<code>+</code>):
            </p>
            <pre><code>{`print("Hello, " + user_name)`}</code></pre>
            <p className={styles.note}>
              Note: We have pre-configured the <code>input()</code> function to automatically return the name <code>"Alex"</code> during testing.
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
          <p className={styles.panelSubtitle}>Write your interactive greeting code below.</p>

          <PythonConsole
            initialCode={customCode}
            expectedOutputs={['Hello, Alex']}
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
            The <code>input()</code> function pauses execution and waits for keyboard input.
            Once the user presses Enter, the typed string is returned and can be saved inside a variable.
            Combining strings together is called **concatenation**. In Python, you can concatenate strings using the <code>+</code> operator.
          </p>
        </div>
      </footer>
    </div>
  );
}
