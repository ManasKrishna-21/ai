import React, { useState } from 'react';
import config from './Activity12.config.json';
import PythonConsole from '../../components/ui/PythonConsole';
import styles from './Activity12.module.css';

export default function Activity12() {
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleVerify = (isCorrect, stdout) => {
    const trimmed = stdout.trim();
    if (trimmed === 'The sky is clear and it is 24C outside') {
      setFeedback('🎉 Code successfully executed! Your python chatbot resolved the "weather" intent and returned the environmental telemetry reply. Building conditional handlers is the baseline step for all rule-based chat engines!');
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect output. Received: "${trimmed}". Expected: "The sky is clear and it is 24C outside". Check your python conditions and spelling!`);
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
          <h2 className={styles.panelTitle}>🎯 Dialogue Reply Mission</h2>
          <p className={styles.panelSubtitle}>Complete the Python function to process inputs and return replies:</p>

          <div className={styles.missionCard}>
            <ol>
              <li>Inspect the conditional structures inside the <code>get_bot_reply</code> function.</li>
              <li>Add an <code>elif intent == "weather":</code> block.</li>
              <li>Return the exact message string: <code>"The sky is clear and it is 24C outside"</code>.</li>
              <li>Test the code by printing the result of <code>get_bot_reply("weather")</code>.</li>
            </ol>
          </div>

          <div className={styles.rulesCard}>
            <h4>💡 Elif Conditions in Python:</h4>
            <pre><code>{`# Evaluating multiple values:
if state == "low":
    return "Dim"
elif state == "high":
    return "Bright"
else:
    return "Off"`}</code></pre>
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
          <p className={styles.panelSubtitle}>Write your chatbot routing script below:</p>

          <PythonConsole
            initialCode={`def get_bot_reply(intent):\n    if intent == "greet":\n        return "Hello! How can I help you?"\n    # 1. Add elif match for "weather"\n    # 2. Return the target weather message string\n    return "I do not understand."\n\n# Test call\nprint(get_bot_reply("weather"))\n`}
            expectedOutputs={["The sky is clear and it is 24C outside"]}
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
            **Rule-based Response Mapping** routes parsed NLP intents to custom text answers.
            By utilizing nested conditional checks (<code>if</code>, <code>elif</code>, <code>else</code>), back-end scripts construct dynamic replies matching the parsed query data without needing random generative layers.
          </p>
        </div>
      </footer>
    </div>
  );
}
