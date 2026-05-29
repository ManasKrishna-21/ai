import React, { useState } from 'react';
import config from './Activity6.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity6.module.css';

export default function Activity6() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === '28.4') {
      setFeedback('🎉 Code successfully executed! You parsed the nested JSON object and printed the temperature value: 28.4. Navigating dict hierarchies is a critical skill when handling IoT telemetry payloads over Web APIs!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. Output was "${trimmed}". Make sure you convert the JSON string using 'json.loads()' and print the nested temperature value: data['sensors']['temperature'].`);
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
        <div className={styles.badge}>🖥️ Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Instructions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 JSON Telemetry Mission</h2>
          <p className={styles.panelSubtitle}>Complete the Python script to decode the JSON stream and print the temperature:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Import the <code>json</code> library (already done).</li>
              <li>Load the string payload using <code>data = json.loads(payload)</code>.</li>
              <li>Access the nested temperature value at path: <code>sensors</code> &rarr; <code>temperature</code>.</li>
              <li>Print that numerical value exactly (no labels, just the float value).</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Dictionary Key Navigation in Python:</h4>
            <pre><code>{`# Accessing nested structures:
data = {
  "user": {
    "profile": { "age": 15 }
  }
}
print(data["user"]["profile"]["age"]) # Prints 15`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your JSON parsing script below:</p>

          <PythonConsole
            initialCode={`import json\n\npayload = """{\n  "system": "motor_logger",\n  "sensors": {\n    "temperature": 28.4,\n    "humidity": 45.2\n  }\n}"""\n\n# 1. Parse the payload string\n# 2. Extract nested temperature value\n# 3. Print the temperature value\n`}
            expectedOutputs={["28.4"]}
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
            **JSON** (JavaScript Object Notation) is the universal format for sending structured data across the web.
            Python's standard <code>json</code> module decodes this text string back into Python dictionaries, allowing index keys to easily retrieve nested temperature or system telemetry values.
          </p>
        </div>
      </footer>
    </div>
  );
}
