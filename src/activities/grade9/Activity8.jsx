import React, { useState } from 'react';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

const STAGES = [
  { id: 'transcribe', name: '🎙️ Speech Tokenizer', desc: 'Transcribes voice audio wave into text tokens: "turn on bedroom light"', correctStep: 0 },
  { id: 'intent', name: '🧠 Intent Classifier', desc: 'Analyzes semantics to classify the target intent: "TurnOnDevice"', correctStep: 1 },
  { id: 'entity', name: '🔍 Entity Resolver', desc: 'Extracts parameters: location = "bedroom", device = "light"', correctStep: 2 },
  { id: 'actuate', name: '⚡ Actuator Controller', desc: 'Sends digital signal to bedroom smart light relay switch', correctStep: 3 }
];

export default function Activity8() {
  const [pipeline, setPipeline] = useState(['intent', 'transcribe', 'actuate', 'entity']); // Scrambled initial list
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const moveUp = (idx) => {
    if (completed || idx === 0) return;
    setPipeline(prev => {
      const copy = [...prev];
      const temp = copy[idx];
      copy[idx] = copy[idx - 1];
      copy[idx - 1] = temp;
      return copy;
    });
  };

  const moveDown = (idx) => {
    if (completed || idx === pipeline.length - 1) return;
    setPipeline(prev => {
      const copy = [...prev];
      const temp = copy[idx];
      copy[idx] = copy[idx + 1];
      copy[idx + 1] = temp;
      return copy;
    });
  };

  const verifyPipeline = () => {
    let allCorrect = true;
    pipeline.forEach((id, stepIndex) => {
      const stageObj = STAGES.find(s => s.id === id);
      if (stageObj.correctStep !== stepIndex) {
        allCorrect = false;
      }
    });

    if (allCorrect) {
      setFeedback('🎉 Outstanding sequencing! Your voice assistant pipeline is perfectly aligned. Audio gets parsed to text first, then classified into general intents, resolved to parameters, and finally sent as api actions to physical actuators!');
      setCompleted(true);
    } else {
      setFeedback('❌ The sequence is incorrect. Think about the order of operations: we must transcribe speech before identifying the intent, and we must resolve details (entities) before commanding the actuator!');
    }
  };

  const resetActivity = () => {
    setPipeline(['intent', 'transcribe', 'actuate', 'entity']);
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
        {/* Left Panel: Scrambled Steps */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧩 Assistant Pipeline Sequencer</h2>
          <p className={styles.panelSubtitle}>Use the Up/Down buttons to order the stages from first to last:</p>

          <div className={styles.sequencerList}>
            {pipeline.map((id, idx) => {
              const stage = STAGES.find(s => s.id === id);
              return (
                <div key={id} className={styles.sequenceCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.stepNum}>Step {idx + 1}</span>
                    <div className={styles.arrowBox}>
                      <button onClick={() => moveUp(idx)} className={styles.arrowBtn} disabled={completed || idx === 0}>▲</button>
                      <button onClick={() => moveDown(idx)} className={styles.arrowBtn} disabled={completed || idx === pipeline.length - 1}>▼</button>
                    </div>
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{stage.name}</h3>
                    <p className={styles.cardDesc}>{stage.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Pipeline visual flow */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📡 System Flowchart Mapping</h2>
          <p className={styles.panelSubtitle}>Active signal trajectory walkthrough:</p>

          <div className={styles.visualFlow}>
            <div className={styles.flowNode}>🎤 Mic Waveform</div>
            <div className={styles.flowConnector}>&darr;</div>

            {pipeline.map((id, idx) => {
              const stage = STAGES.find(s => s.id === id);
              const isCorrect = stage.correctStep === idx;
              return (
                <React.Fragment key={id}>
                  <div className={`${styles.flowNodeBox} ${isCorrect && completed ? styles.flowNodeCorrect : ''}`}>
                    <strong>{stage.name}</strong>
                    <small>{stage.desc.slice(0, 45)}...</small>
                  </div>
                  {idx < pipeline.length - 1 && <div className={styles.flowConnector}>&darr;</div>}
                </React.Fragment>
              );
            })}

            <div className={styles.flowConnector}>&darr;</div>
            <div className={`${styles.flowNodeActuator} ${completed ? styles.actuatorOn : ''}`}>
              💡 Bedroom Light: {completed ? 'ON (Activated)' : 'OFF'}
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyPipeline}>
                🔬 Compile Assistant Pipeline
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Pipeline 🔄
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
            Modern virtual assistants (like Siri, Alexa, or custom dashboard agents) process speech inputs through multi-layered **Routing Trees**.
            By chaining dedicated microservices (ASR transcription &rarr; NLU classification &rarr; parameter entity parsing &rarr; API execution), they safely map sounds to smart outputs!
          </p>
        </div>
      </footer>
    </div>
  );
}
