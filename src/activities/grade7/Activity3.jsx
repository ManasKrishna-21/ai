import React, { useState } from 'react';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const SCENARIOS = [
  {
    id: 'bias_s1',
    title: '💼 Resume Filter Incident',
    text: "A large company trained an AI recruiter using resumes submitted over a 10-year period (which were 85% male). The AI learned to penalize resumes containing the word 'Women's' (e.g., 'Women's chess club captain') and rated women's colleges lower.",
    options: [
      { key: 'historical', name: 'Historical Bias', description: 'Reflects human prejudices or societal inequalities present in past data.' },
      { key: 'selection', name: 'Selection Bias', description: 'Occurs when the dataset does not represent the actual user population.' },
      { key: 'feedback', name: 'Feedback Bias', description: 'Creates a loop where AI predictions reinforce and worsen the data bias.' }
    ],
    correctKey: 'historical',
    mitigation: '💡 Mitigation: Retrain models on blinded/masked resumes, manually adjust class weights, and implement fairness constraints on feature selections.'
  },
  {
    id: 'bias_s2',
    title: '🏥 Skin Disease Scanner',
    text: 'A medical startup created an app to detect skin cancer. However, the model was trained on a dataset where 96% of the images were from light-skinned patients. When tested on dark-skinned patients, its accuracy dropped from 95% to below 40%.',
    options: [
      { key: 'historical', name: 'Historical Bias', description: 'Reflects human prejudices or societal inequalities present in past data.' },
      { key: 'selection', name: 'Selection Bias', description: 'Occurs when the dataset does not represent the actual user population.' },
      { key: 'feedback', name: 'Feedback Bias', description: 'Creates a loop where AI predictions reinforce and worsen the data bias.' }
    ],
    correctKey: 'selection',
    mitigation: '💡 Mitigation: Actively partner with global clinics to collect balanced, diverse skin-tone clinical images before deploying diagnostic features.'
  },
  {
    id: 'bias_s3',
    title: '🚔 Patrol Allocation System',
    text: 'A police department deployed a predictive patrol system trained on historic arrest records. Since patrols were directed to neighborhood X, police made more arrests there, feeding the database. The AI interpreted this as a validation loop, requesting even more patrols for X.',
    options: [
      { key: 'historical', name: 'Historical Bias', description: 'Reflects human prejudices or societal inequalities present in past data.' },
      { key: 'selection', name: 'Selection Bias', description: 'Occurs when the dataset does not represent the actual user population.' },
      { key: 'feedback', name: 'Feedback Bias', description: 'Creates a loop where AI predictions reinforce and worsen the data bias.' }
    ],
    correctKey: 'feedback',
    mitigation: '💡 Mitigation: Base patrol algorithms on citizen calls-for-service rather than arrests, and inject randomized patrol maps to gather unbiased baseline stats.'
  }
];

export default function Activity3() {
  const [answers, setAnswers] = useState({}); // scenarioId -> choiceKey
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [showMitigations, setShowMitigations] = useState(false);

  const selectAnswer = (scenarioId, choiceKey) => {
    if (showMitigations) return; // Locked after verification
    setAnswers({ ...answers, [scenarioId]: choiceKey });
  };

  const verifyAnswers = () => {
    const totalSelected = Object.keys(answers).length;
    if (totalSelected < SCENARIOS.length) {
      setFeedback('⚠️ Please make a selection for all three scenarios before verifying.');
      return;
    }

    const correctCount = SCENARIOS.filter(s => answers[s.id] === s.correctKey).length;
    if (correctCount === SCENARIOS.length) {
      setFeedback('🎉 Perfect! You successfully identified the correct bias types across all case studies.');
      setShowMitigations(true);
      setCompleted(true);
    } else {
      setFeedback(`❌ Incorrect. You got ${correctCount}/${SCENARIOS.length} correct. Examine the definitions carefully and try again!`);
    }
  };

  const resetActivity = () => {
    setAnswers({});
    setCompleted(false);
    setFeedback('');
    setShowMitigations(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {/* Case studies list */}
      <div className={styles.scenariosGrid}>
        {SCENARIOS.map(s => {
          const selected = answers[s.id];
          const isCorrect = selected === s.correctKey;
          return (
            <div 
              key={s.id} 
              className={`${styles.scenarioCard} ${showMitigations ? (isCorrect ? styles.cardCorrect : styles.cardIncorrect) : ''}`}
            >
              <h3>{s.title}</h3>
              <p className={styles.scenarioText}>{s.text}</p>

              {/* Options */}
              <div className={styles.optionsList}>
                {s.options.map(opt => {
                  const active = selected === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => selectAnswer(s.id, opt.key)}
                      className={`${styles.optionBtn} ${active ? styles.activeOption : ''}`}
                      disabled={showMitigations}
                    >
                      <div className={styles.optionHeader}>
                        <strong>{opt.name}</strong>
                      </div>
                      <p className={styles.optionDesc}>{opt.description}</p>
                    </button>
                  );
                })}
              </div>

              {showMitigations && (
                <div className={styles.mitigationBlock}>
                  <p>{s.mitigation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.actionRow}>
        {feedback && (
          <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
            <p>{feedback}</p>
          </div>
        )}

        <div className={styles.btnGroup}>
          {!showMitigations ? (
            <button className={styles.btnVerify} onClick={verifyAnswers}>
              🔍 Verify Matchings
            </button>
          ) : (
            <button className={styles.btnReset} onClick={resetActivity}>
              Try Again 🔄
            </button>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            AI model **bias** is not an intentional choice by computers.
            It is a statistical reflection of inputs:
            1. **Historical Bias**: Encodes human prejudice directly.
            2. **Selection Bias**: Fails to represent all demographics fairly.
            3. **Feedback Bias**: Reinforces its own errors.
            Mitigating bias requires continuous audits, diverse data collections, and transparent mathematical checkpoints!
          </p>
        </div>
      </footer>
    </div>
  );
}
