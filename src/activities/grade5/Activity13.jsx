import React, { useState } from 'react';
import config from './Activity13.config.json';
import styles from './Activity13.module.css';

const OPTIONS_KW = ['IF', 'WHILE', 'SET', 'REPEAT'];
const OPTIONS_COND = ['temperature > 30', 'temperature < 20', 'temperature == 30'];
const OPTIONS_THEN = ['THEN', 'DO', 'ELSE'];

export default function Activity13() {
  const [kw1, setKw1] = useState('');
  const [cond, setCond] = useState('');
  const [then1, setThen1] = useState('');
  const [print1, setPrint1] = useState('');
  const [print2, setPrint2] = useState('');

  const [isRunning, setIsRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [completed, setCompleted] = useState(false);

  const runCode = () => {
    // Validate the pseudocode blocks
    if (kw1 !== 'IF' || cond !== 'temperature > 30' || then1 !== 'THEN') {
      setTerminalLogs([
        '❌ SYNTAX ERROR: Condition header invalid.',
        'Expected: IF temperature > 30 THEN'
      ]);
      return;
    }

    if (!print1.toLowerCase().includes('hot') || !print2.toLowerCase().includes('nice')) {
      setTerminalLogs([
        '⚡ Code Compiled.',
        'Running...',
        'SET temperature TO 32',
        'Evaluating: 32 > 30 -> TRUE',
        `PRINT: "${print1 || '(empty)'}"`,
        '❌ LOGIC ERROR: The output messages are incorrect. Please match the prompt requirements.'
      ]);
      return;
    }

    setIsRunning(true);
    setTerminalLogs([
      '⚙️ Compiling pseudocode...',
      '🚀 Execution Started:'
    ]);

    setTimeout(() => {
      setTerminalLogs(prev => [
        ...prev,
        '🔹 SET temperature TO 32',
        '🔹 Evaluating condition: IF 32 > 30 (TRUE)'
      ]);
    }, 1000);

    setTimeout(() => {
      setTerminalLogs(prev => [
        ...prev,
        `🟢 OUTPUT: "${print1}"`,
        '✅ PROGRAM COMPLETED SUCCESSFULLY!'
      ]);
      setCompleted(true);
      setIsRunning(false);
    }, 2500);
  };

  const resetActivity = () => {
    setKw1('');
    setCond('');
    setThen1('');
    setPrint1('');
    setPrint2('');
    setTerminalLogs([]);
    setCompleted(false);
    setIsRunning(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📜 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Mission specs */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📋 Coding Challenge</h2>
          <p className={styles.panelSubtitle}>Translate this logic challenge into structured pseudocode:</p>
          <div className={styles.challengeBox}>
            <p><strong>Goal:</strong> Check the sensor temperature. If it is hot (over 30°), tell the user to turn on the fan. Otherwise, tell them it is nice weather.</p>
            <div className={styles.flowchart}>
              <div className={styles.flowNode}>START</div>
              <div className={styles.flowArrow}>⬇️</div>
              <div className={styles.flowNode}>SET Temp = 32</div>
              <div className={styles.flowArrow}>⬇️</div>
              <div className={styles.flowNodeCond}>Is Temp &gt; 30?</div>
              <div className={styles.flowBranch}>
                <div>YES ➡️ PRINT "Too Hot! Turn on fan"</div>
                <div>NO ➡️ PRINT "Nice Weather"</div>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Pseudocode Editor */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Editor Workspace</h2>
          <p className={styles.panelSubtitle}>Complete the slots to form valid algorithm structures.</p>

          <div className={styles.editor}>
            {/* Line 1 */}
            <div className={styles.editorLine}>
              <span className={styles.lineNum}>1</span>
              <code>SET temperature TO 32</code>
            </div>

            {/* Line 2 */}
            <div className={styles.editorLine}>
              <span className={styles.lineNum}>2</span>
              <select value={kw1} onChange={(e) => setKw1(e.target.value)} className={styles.selectKw}>
                <option value="">(keyword)</option>
                {OPTIONS_KW.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              <select value={cond} onChange={(e) => setCond(e.target.value)} className={styles.selectCond}>
                <option value="">(condition)</option>
                {OPTIONS_COND.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              <select value={then1} onChange={(e) => setThen1(e.target.value)} className={styles.selectKw}>
                <option value="">(then)</option>
                {OPTIONS_THEN.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            {/* Line 3 */}
            <div className={styles.editorLine}>
              <span className={styles.lineNum}>3</span>
              <code className={styles.indent}>PRINT </code>
              <input
                type="text"
                value={print1}
                onChange={(e) => setPrint1(e.target.value)}
                placeholder='"Too Hot! Turn on fan"'
                className={styles.input}
              />
            </div>

            {/* Line 4 */}
            <div className={styles.editorLine}>
              <span className={styles.lineNum}>4</span>
              <code>ELSE</code>
            </div>

            {/* Line 5 */}
            <div className={styles.editorLine}>
              <span className={styles.lineNum}>5</span>
              <code className={styles.indent}>PRINT </code>
              <input
                type="text"
                value={print2}
                onChange={(e) => setPrint2(e.target.value)}
                placeholder='"Nice Weather"'
                className={styles.input}
              />
            </div>

            {/* Line 6 */}
            <div className={styles.editorLine}>
              <span className={styles.lineNum}>6</span>
              <code>ENDIF</code>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnRun} onClick={runCode} disabled={isRunning}>
              {isRunning ? 'Running...' : '⚙️ Execute Pseudocode'}
            </button>
            <button className={styles.btnReset} onClick={resetActivity}>
              Clear Workspace 🔄
            </button>
          </div>
        </div>

        {/* Right Side: Output Terminal */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📟 Terminal Output</h2>
          <p className={styles.panelSubtitle}>See compilation logs and stdout messages.</p>
          <div className={styles.terminal}>
            {terminalLogs.length === 0 ? (
              <span className={styles.terminalEmpty}>Console idle. Execute code to see output logs.</span>
            ) : (
              terminalLogs.map((log, idx) => (
                <div key={idx} className={styles.logLine}>{log}</div>
              ))
            )}
          </div>
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>📝💻🚀</div>
            <h2>Pseudocode Coder!</h2>
            <p>You correctly formatted conditional branch statements (IF-THEN-ELSE) to execute algorithmic logic!</p>
            <button className={styles.btnResetGame} onClick={resetActivity}>
              Reset Challenge 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Pseudocode** is an informal way of writing description code that doesn't require strict programming language syntax.
            It uses keywords like **IF**, **THEN**, **ELSE**, and **PRINT** to lay out logic, helping developers plan and review algorithms before writing actual software!
          </p>
        </div>
      </footer>
    </div>
  );
}
