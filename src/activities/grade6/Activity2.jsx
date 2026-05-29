import React, { useState } from 'react';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

const VARIABLE_NAMES = [
  { id: 'v1', name: 'player_score', isValid: true, reason: 'Uses only letters and underscores.' },
  { id: 'v2', name: '1st_place', isValid: false, reason: 'Cannot start with a number.' },
  { id: 'v3', name: 'high score', isValid: false, reason: 'Cannot contain spaces.' },
  { id: 'v4', name: 'user_name', isValid: true, reason: 'Valid combination of letters and underscore.' },
  { id: 'v5', name: 'total$', isValid: false, reason: 'Cannot contain special characters like $.' }
];

export default function Activity2() {
  const [step, setStep] = useState(1); // 1: Tracing simulation, 2: Naming game, 3: Completed
  const [traceStep, setTraceStep] = useState(0); // 0 to 4
  const [scoreBox, setScoreBox] = useState('?');
  const [playerNameBox, setPlayerNameBox] = useState('?');
  const [userScoreInput, setUserScoreInput] = useState('');

  const [sortedNames, setSortedNames] = useState({}); // nameId -> 'valid' or 'invalid'
  const [selectedName, setSelectedName] = useState(null);

  const [feedback, setFeedback] = useState('');

  const runTraceStep = () => {
    const next = traceStep + 1;
    setTraceStep(next);

    if (next === 1) {
      setPlayerNameBox('"Alice"');
      setFeedback('playerName variable set to "Alice".');
    } else if (next === 2) {
      setScoreBox(0);
      setFeedback('score variable initialized to 0.');
    } else if (next === 3) {
      setScoreBox(10);
      setFeedback('score updated: 0 + 10 = 10.');
    } else if (next === 4) {
      setScoreBox(15);
      setFeedback('score updated: 10 + 5 = 15.');
    }
  };

  const checkTraceAnswer = () => {
    if (userScoreInput.trim() === '15') {
      setFeedback('🎉 Correct! score is now 15.');
      setTimeout(() => {
        setStep(2);
        setFeedback('Now, let\'s sort valid Python variable names from invalid ones!');
      }, 2000);
    } else {
      setFeedback(`❌ Incorrect. Look at the box values: score is ${scoreBox}.`);
    }
  };

  const selectName = (nameObj) => {
    setSelectedName(nameObj);
    setFeedback(`Selected "${nameObj.name}". Is this a valid Python variable name?`);
  };

  const sortName = (category) => {
    if (!selectedName) return;

    const nextSorted = { ...sortedNames, [selectedName.id]: category };
    setSortedNames(nextSorted);
    setSelectedName(null);

    // Verify
    const correctCount = VARIABLE_NAMES.filter(v => nextSorted[v.id] === (v.isValid ? 'valid' : 'invalid')).length;
    const totalSorted = Object.keys(nextSorted).length;

    if (totalSorted === VARIABLE_NAMES.length) {
      if (correctCount === VARIABLE_NAMES.length) {
        setFeedback('🎉 Correct! You classified all variable names according to Python style rules.');
        setStep(3);
      } else {
        setFeedback(`❌ Some names are misclassified. Check Python rules and try again!`);
      }
    } else {
      setFeedback(`Sorted! ${VARIABLE_NAMES.length - totalSorted} variables remaining.`);
    }
  };

  const resetActivity = () => {
    setStep(1);
    setTraceStep(0);
    setScoreBox('?');
    setPlayerNameBox('?');
    setUserScoreInput('');
    setSortedNames({});
    setSelectedName(null);
    setFeedback('');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📦 Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {step === 1 && (
        <div className={styles.panel}>
          <h2>Part 1: Trace the Memory Boxes</h2>
          <p>Click "Run Line" to execute each instruction line-by-line and watch the values inside the boxes change.</p>

          <div className={styles.simGrid}>
            <div className={styles.codeColumn}>
              <h3>Program Script</h3>
              <div className={`${styles.codeLine} ${traceStep === 1 ? styles.activeLine : ''}`}>
                <code>playerName = "Alice"</code>
              </div>
              <div className={`${styles.codeLine} ${traceStep === 2 ? styles.activeLine : ''}`}>
                <code>score = 0</code>
              </div>
              <div className={`${styles.codeLine} ${traceStep === 3 ? styles.activeLine : ''}`}>
                <code>score = score + 10</code>
              </div>
              <div className={`${styles.codeLine} ${traceStep === 4 ? styles.activeLine : ''}`}>
                <code>score = score + 5</code>
              </div>

              <button
                className={styles.btnPrimary}
                onClick={runTraceStep}
                disabled={traceStep >= 4}
                style={{ marginTop: '1rem' }}
              >
                ➡️ Run Next Line
              </button>
            </div>

            <div className={styles.memoryColumn}>
              <h3>RAM (Computer Memory)</h3>
              <div className={styles.memoryGrid}>
                <div className={styles.memBox}>
                  <span className={styles.boxLabel}>playerName</span>
                  <div className={styles.boxContent}>{playerNameBox}</div>
                </div>

                <div className={styles.memBox}>
                  <span className={styles.boxLabel}>score</span>
                  <div className={styles.boxContent}>{scoreBox}</div>
                </div>
              </div>

              {traceStep === 4 && (
                <div className={styles.inputGroup} style={{ marginTop: '1rem' }}>
                  <label>What is the final value of score?</label>
                  <input
                    type="number"
                    value={userScoreInput}
                    onChange={(e) => setUserScoreInput(e.target.value)}
                    className={styles.input}
                    placeholder="Enter total score"
                  />
                  <button className={styles.btnPrimary} onClick={checkTraceAnswer}>
                    Verify
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className={styles.panel}>
          <h2>Part 2: Variable Naming Audits</h2>
          <p>Choose a name card and sort it. In Python, variables cannot contain spaces, special characters, or start with numbers!</p>

          <div className={styles.namingGame}>
            <div className={styles.pool}>
              <h3>Variable Names Pool</h3>
              <div className={styles.poolGrid}>
                {VARIABLE_NAMES.map(v => {
                  const isSorted = sortedNames[v.id] !== undefined;
                  if (isSorted) return null;
                  return (
                    <button
                      key={v.id}
                      onClick={() => selectName(v)}
                      className={`${styles.nameCard} ${selectedName?.id === v.id ? styles.selectedCard : ''}`}
                    >
                      <code>{v.name}</code>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.bins}>
              <div className={styles.bin} onClick={() => sortName('valid')}>
                <h3 className={styles.validTitle}>🟢 Valid Names</h3>
                <div className={styles.binContent}>
                  {VARIABLE_NAMES.filter(v => sortedNames[v.id] === 'valid').map(v => (
                    <span key={v.id} className={styles.placedName}>
                      {v.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.bin} onClick={() => sortName('invalid')}>
                <h3 className={styles.invalidTitle}>🔴 Invalid Names</h3>
                <div className={styles.binContent}>
                  {VARIABLE_NAMES.filter(v => sortedNames[v.id] === 'invalid').map(v => (
                    <span key={v.id} className={styles.placedName}>
                      {v.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button className={styles.btnReset} onClick={resetActivity}>
            Restart Game 🔄
          </button>
        </div>
      )}

      {step === 3 && (
        <div className={styles.panel}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>📦🏅💡</div>
            <h2>Memory Master!</h2>
            <p>You tracked memory variable assignment states and audited variable naming convention rules successfully.</p>
            <button className={styles.btnReset} onClick={resetActivity}>
              Start Over 🔄
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <div className={styles.feedbackCard} style={{ marginTop: '1rem' }}>
          <p>{feedback}</p>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            A **variable** is a named location in a computer's memory (RAM) used to store data.
            Assigning a value (e.g. `score = 5`) overwrites whatever was in that memory location previously.
            In Python, valid variable names must begin with a letter or underscore, and can only contain letters, numbers, and underscores.
          </p>
        </div>
      </footer>
    </div>
  );
}
