import React, { useState } from 'react';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

const TURNS = [
  { id: 'greet', sender: 'assistant', text: '“Welcome back! I am online. How can I assist you with your smart devices today?”', correct: 'greeting' },
  { id: 'clarify', sender: 'assistant', text: '“I found two heaters active. Did you mean the bedroom heater or the kitchen heater?”', correct: 'clarification' },
  { id: 'confirm', sender: 'assistant', text: '“Understood. Setting the bedroom heater temperature target to 24°C.”', correct: 'confirmation' },
  { id: 'complete', sender: 'assistant', text: '“All done! The heater has adjusted, and target temperature is locked.”', correct: 'completion' }
];

export default function Activity11() {
  const [selections, setSelections] = useState({
    greet: '',
    clarify: '',
    confirm: '',
    complete: ''
  });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSelect = (id, val) => {
    if (completed) return;
    setSelections(prev => ({ ...prev, [id]: val }));
  };

  const handleVerify = () => {
    let allOk = true;
    for (const turn of TURNS) {
      if (selections[turn.id] !== turn.correct) {
        allOk = false;
      }
    }

    if (allOk) {
      setFeedback('🎉 Dialogue acts matched! You successfully classified the conversational state trajectory. Dialogue tracking systems use these act classifications to predict when the assistant should request details, confirm targets, or close sockets!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some dialogue tags are incorrect. Remember: Greetings open conversations, Clarifications solve ambiguities, Confirmations repeat goals, and Completions summarize finished tasks.');
    }
  };

  const resetActivity = () => {
    setSelections({ greet: '', clarify: '', confirm: '', complete: '' });
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>💬 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Chat bubble flow */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💬 Chatbot Dialogue History</h2>
          <p className={styles.panelSubtitle}>Match each speech turn to its logical Dialogue Act type:</p>

          <div className={styles.chatFlow}>
            {TURNS.map(turn => (
              <div key={turn.id} className={styles.chatRow}>
                <div className={styles.bubbleCard}>
                  <div className={styles.senderHeader}>🤖 Assistant Response</div>
                  <p className={styles.bubbleText}>{turn.text}</p>
                </div>
                <div className={styles.selectWrapper}>
                  <span className={styles.selectLabel}>Dialogue Act:</span>
                  <select
                    value={selections[turn.id]}
                    onChange={(e) => handleSelect(turn.id, e.target.value)}
                    className={styles.actSelect}
                    disabled={completed}
                  >
                    <option value="">-- Tag Act Type --</option>
                    <option value="greeting">Greeting (Opening Greeting)</option>
                    <option value="clarification">Clarification (Disambiguate details)</option>
                    <option value="confirmation">Confirmation (Validate target request)</option>
                    <option value="completion">Completion (Report task finished)</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Descriptions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 State Machine Diagnostics</h2>
          <p className={styles.panelSubtitle}>Conversational State definition breakdown:</p>

          <div className={styles.diagnosticsList}>
            <div className={styles.stateDetail}>
              <strong>👋 Greeting</strong>
              <p>Signals assistant is awake and ready to listen to commands.</p>
            </div>
            <div className={styles.stateDetail}>
              <strong>❓ Clarification</strong>
              <p>Triggers when parameters are ambiguous or key slots are empty.</p>
            </div>
            <div className={styles.stateDetail}>
              <strong>👍 Confirmation</strong>
              <p>Confirms parameters to ensure safe actuator writes.</p>
            </div>
            <div className={styles.stateDetail}>
              <strong>🏁 Completion</strong>
              <p>Closes transaction loops after actuator feedback is confirmed.</p>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify State Machine
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Conversation 🔄
              </button>
            )}
          </div>
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Dialogue Act Mapping** models user and bot speech utterances into functional classes.
            By tracking dialogue acts through finite state machines, chatbots maintain coherence across multi-turn exchanges rather than failing if statements deviate from rigid keywords.
          </p>
        </div>
      </footer>
    </div>
  );
}
