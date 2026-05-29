import React, { useState } from 'react';
import config from './Activity11.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity11.module.css';

export default function Activity11() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '50') {
      setFeedback('🎉 Outstanding! You cast the string variables to integers and printed their mathematical sum (50) correctly!');
      setCompleted(true);
    } else if (trimmed.includes('2030')) {
      setFeedback('❌ Error: Your program outputted "2030". This is string concatenation! You forgot to cast the variables to integers using int().');
      setCompleted(false);
    } else {
      setFeedback('❌ Incorrect. Ensure you convert both variables using int() and print their sum (50).');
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
          <p className={styles.panelSubtitle}>Perform type conversion to execute mathematical addition on numeric strings:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>You are given two string variables: <code>text_num1 = "20"</code> and <code>text_num2 = "30"</code>.</li>
              <li>Convert both strings to integers using the <code>int()</code> function.</li>
              <li>Add the integers together and print the result!</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>⚠️ Warning: String Concatenation</h4>
            <p>
              Adding two string values together (<code>"20" + "30"</code>) yields <code>"2030"</code>.
              You must convert them to numbers to get the mathematical sum:
            </p>
            <pre><code>{`# String concatenation: outputs "2030"
print(text_num1 + text_num2)

# Integer addition: outputs 50
print(int(text_num1) + int(text_num2))`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your typecasting code below.</p>

          <PythonConsole
            initialCode={`text_num1 = "20"\ntext_num2 = "30"\n\n# Convert text_num1 and text_num2 to integers and print their sum below\n`}
            expectedOutputs={['50']}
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
            **Type Casting** refers to converting a value of one data type into another.
            Python provides built-in functions: <code>int()</code> converts strings/floats to integers, <code>float()</code> converts strings/integers to decimal floats, and <code>str()</code> converts numbers to strings.
            Casting is critical when processing data from input forms or text databases, which are read as strings by default!
          </p>
        </div>
      </footer>
    </div>
  );
}
