import React, { useState, useCallback, useMemo } from 'react';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

const SYMPTOMS = [
  { id: 'fever', name: 'Fever', emoji: '🌡️' },
  { id: 'cough', name: 'Cough', emoji: '💨' },
  { id: 'runny_nose', name: 'Runny Nose', emoji: '💧' },
  { id: 'sore_throat', name: 'Sore Throat', emoji: '🗣️' },
  { id: 'headache', name: 'Headache', emoji: '🤕' },
  { id: 'fatigue', name: 'Fatigue', emoji: '🥱' }
];

const DISEASES = [
  { id: 'cold', name: 'Common Cold', icon: '🤧' },
  { id: 'flu', name: 'Flu (Influenza)', icon: '🤒' },
  { id: 'migraine', name: 'Migraine', icon: '🌀' },
  { id: 'allergy', name: 'Allergy', icon: '🌸' }
];

const PATIENTS = [
  {
    id: 1,
    name: 'Patient Leo',
    symptoms: ['runny_nose', 'sore_throat'],
    expectedDisease: 'cold',
    description: 'Leo is sneezing a lot and has a scratchy throat, but no fever.'
  },
  {
    id: 2,
    name: 'Patient Sophia',
    symptoms: ['fever', 'cough', 'fatigue'],
    expectedDisease: 'flu',
    description: 'Sophia has a high temperature, a dry cough, and feels completely exhausted.'
  },
  {
    id: 3,
    name: 'Patient Max',
    symptoms: ['headache', 'fatigue'],
    expectedDisease: 'migraine',
    description: 'Max has a severe throbbing headache and feels very tired, but has no runny nose.'
  },
  {
    id: 4,
    name: 'Patient Lily',
    symptoms: ['runny_nose'],
    expectedDisease: 'allergy',
    description: 'Lily has a runny nose every time she walks near pollen, but she feels fine otherwise.'
  }
];

export default function Activity2() {
  const [rules, setRules] = useState([]);
  const [selectedIf1, setSelectedIf1] = useState(SYMPTOMS[0].id);
  const [operator, setOperator] = useState('AND');
  const [selectedIf2, setSelectedIf2] = useState(SYMPTOMS[1].id);
  const [selectedThen, setSelectedThen] = useState(DISEASES[0].id);
  
  const [patientIndex, setPatientIndex] = useState(0);
  const [diagnosedDisease, setDiagnosedDisease] = useState('');
  const [testFeedback, setTestFeedback] = useState(null); // { isCorrect: boolean, text: string }
  const [successList, setSuccessList] = useState({}); // patientId -> boolean
  const [completed, setCompleted] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const addRule = () => {
    // Avoid duplicate rules
    const ruleExists = rules.some(
      (r) =>
        r.if1 === selectedIf1 &&
        r.op === operator &&
        r.if2 === selectedIf2 &&
        r.then === selectedThen
    );
    if (ruleExists) return;

    const newRule = {
      id: `rule_${Date.now()}`,
      if1: selectedIf1,
      op: operator,
      if2: selectedIf2,
      then: selectedThen
    };
    setRules([...rules, newRule]);
  };

  const removeRule = (id) => {
    setRules(rules.filter((r) => r.id !== id));
  };

  const runExpertSystem = (patientSymptoms) => {
    // Evaluate each rule
    for (const rule of rules) {
      const cond1 = patientSymptoms.includes(rule.if1);
      const cond2 = patientSymptoms.includes(rule.if2);
      
      let evaluatesTrue = false;
      if (rule.op === 'AND') {
        evaluatesTrue = cond1 && cond2;
      } else if (rule.op === 'OR') {
        evaluatesTrue = cond1 || cond2;
      }

      if (evaluatesTrue) {
        return rule.then;
      }
    }
    return ''; // Undiagnosed
  };

  const currentPatient = PATIENTS[patientIndex];

  const handleDiagnose = () => {
    const diagnosis = runExpertSystem(currentPatient.symptoms);
    setDiagnosedDisease(diagnosis);

    const diseaseName = DISEASES.find(d => d.id === diagnosis)?.name || 'Unknown/Undiagnosed';

    if (diagnosis === currentPatient.expectedDisease) {
      setSuccessList({ ...successList, [currentPatient.id]: true });
      setTestFeedback({
        isCorrect: true,
        text: `Success! Your expert system correctly diagnosed ${currentPatient.name} with ${diseaseName}!`
      });
    } else {
      setTestFeedback({
        isCorrect: false,
        text: diagnosis === ''
          ? `No rules fired! Your expert system couldn't diagnose ${currentPatient.name}. Check your rules or add a new one.`
          : `Incorrect diagnosis! Your system diagnosed ${currentPatient.name} with ${diseaseName}, but they have ${DISEASES.find(d => d.id === currentPatient.expectedDisease).name}.`
      });
    }
  };

  const nextPatient = () => {
    setTestFeedback(null);
    setDiagnosedDisease('');
    if (patientIndex < PATIENTS.length - 1) {
      setPatientIndex(patientIndex + 1);
    } else {
      // Check if all diagnosed correctly
      const allSuccess = PATIENTS.every((p) => successList[p.id]);
      if (allSuccess) {
        setCompleted(true);
      } else {
        setPatientIndex(0); // Loop back
      }
    }
  };

  const getRuleText = (rule) => {
    const s1 = SYMPTOMS.find((s) => s.id === rule.if1)?.name;
    const s2 = SYMPTOMS.find((s) => s.id === rule.if2)?.name;
    const d = DISEASES.find((di) => di.id === rule.then)?.name;
    return `IF ${s1} ${rule.op} ${s2} THEN ${d}`;
  };

  return (
    <div className={styles.container}>
      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🩺🤖</div>
            <h2>Expert Diagnostician!</h2>
            <p>Your Rule-Based Expert System has correctly diagnosed all patients!</p>
            <button className={styles.btnReset} onClick={() => { setCompleted(false); setSuccessList({}); setRules([]); setPatientIndex(0); setTestFeedback(null); }}>
              Reset System & Rebuild 🔄
            </button>
          </div>
        </div>
      )}

      <header className={styles.header}>
        <div className={styles.badge}>💻 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Rule Builder & Rules List */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🛠️ Knowledge Base Builder</h2>
          <p className={styles.panelSubtitle}>Create diagnostic IF-THEN rules for your AI Expert System.</p>

          <div className={styles.ruleBuilder}>
            <div className={styles.ruleBuilderRow}>
              <span className={styles.keyword}>IF</span>
              <select value={selectedIf1} onChange={(e) => setSelectedIf1(e.target.value)} className={styles.select}>
                {SYMPTOMS.map((s) => (
                  <option key={s.id} value={s.id}>{s.emoji} {s.name}</option>
                ))}
              </select>
            </div>

            <div className={styles.ruleBuilderRow}>
              <select value={operator} onChange={(e) => setOperator(e.target.value)} className={`${styles.select} ${styles.selectOp}`}>
                <option value="AND">AND</option>
                <option value="OR">OR</option>
              </select>
            </div>

            <div className={styles.ruleBuilderRow}>
              <select value={selectedIf2} onChange={(e) => setSelectedIf2(e.target.value)} className={styles.select}>
                {SYMPTOMS.map((s) => (
                  <option key={s.id} value={s.id}>{s.emoji} {s.name}</option>
                ))}
              </select>
            </div>

            <div className={styles.ruleBuilderRow}>
              <span className={styles.keyword}>THEN</span>
              <select value={selectedThen} onChange={(e) => setSelectedThen(e.target.value)} className={styles.select}>
                {DISEASES.map((d) => (
                  <option key={d.id} value={d.id}>{d.icon} {d.name}</option>
                ))}
              </select>
            </div>

            <button className={styles.btnAddRule} onClick={addRule}>
              ➕ Add Rule to Knowledge Base
            </button>
          </div>

          <div className={styles.rulesListSection}>
            <h3>📚 Active Rules ({rules.length})</h3>
            {rules.length === 0 ? (
              <p className={styles.emptyRules}>No rules created yet. Your system will not fire any diagnosis.</p>
            ) : (
              <div className={styles.rulesList}>
                {rules.map((rule) => (
                  <div key={rule.id} className={styles.ruleCard}>
                    <span className={styles.ruleText}>{getRuleText(rule)}</span>
                    <button className={styles.btnDeleteRule} onClick={() => removeRule(rule.id)}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Virtual Patient Diagnostics */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧪 Diagnostics Lab</h2>
          <p className={styles.panelSubtitle}>Test your expert system rules on patients.</p>

          <div className={styles.patientConsole}>
            <div className={styles.patientHeader}>
              <div className={styles.patientAvatar}>👤</div>
              <div>
                <h3 className={styles.patientName}>{currentPatient.name}</h3>
                <span className={styles.patientStatus}>
                  {successList[currentPatient.id] ? '✅ Correctly Diagnosed' : '⏳ Diagnostic Pending'}
                </span>
              </div>
            </div>

            <p className={styles.patientDesc}>"{currentPatient.description}"</p>

            <div className={styles.symptomsContainer}>
              <h4>Exhibited Symptoms:</h4>
              <div className={styles.symptomsList}>
                {currentPatient.symptoms.map((symId) => {
                  const sym = SYMPTOMS.find((s) => s.id === symId);
                  return (
                    <span key={symId} className={styles.symptomBadge}>
                      {sym?.emoji} {sym?.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className={styles.diagnosisActions}>
              <button className={styles.btnDiagnose} onClick={handleDiagnose}>
                ⚡ Run Expert System Diagnosis
              </button>
            </div>

            {testFeedback && (
              <div className={`${styles.feedbackCard} ${testFeedback.isCorrect ? styles.feedbackSuccess : styles.feedbackError}`}>
                <p>{testFeedback.text}</p>
                {testFeedback.isCorrect && (
                  <button className={styles.btnNextPatient} onClick={nextPatient}>
                    {patientIndex < PATIENTS.length - 1 ? 'Next Patient ➡️' : 'Analyze Results 🔍'}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className={styles.hintsSection}>
            <button className={styles.btnHintsToggle} onClick={() => setShowHints(!showHints)}>
              💡 {showHints ? 'Hide Hints' : 'Stuck? Get Hints'}
            </button>
            {showHints && (
              <div className={styles.hintsContainer}>
                {config.hints.map((hint, idx) => (
                  <div key={idx} className={styles.hintItem}>💡 {hint}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Programming Concept Highlight */}
      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            An <strong>expert system</strong> is a computer program that uses AI technologies to simulate the judgment and behavior of a human or an organization that has expert knowledge and experience in a particular field.
            It evaluates a set of **IF-THEN** rules stored in its knowledge base against facts provided (symptoms) to make logical conclusions (diagnoses).
          </p>
        </div>
      </footer>
    </div>
  );
}
