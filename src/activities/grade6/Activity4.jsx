import React, { useState } from 'react';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const BLOCKS_POOL = [
  { id: 'b1', code: 'if is_raining:', isCorrect: true, order: 0 },
  { id: 'b2', code: '    print("Stay inside!")', isCorrect: true, order: 1 },
  { id: 'b3', code: 'else:', isCorrect: true, order: 2 },
  { id: 'b4', code: '    print("Go outside!")', isCorrect: true, order: 3 },
  { id: 'b5', code: 'print("Stay inside!")', isCorrect: false, reason: 'Missing indentation!' },
  { id: 'b6', code: 'if not raining:', isCorrect: false, reason: 'Variable is named is_raining.' }
];

export default function Activity4() {
  const [selectedBlocks, setSelectedBlocks] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [scenarioOutput, setScenarioOutput] = useState('');

  const addBlock = (block) => {
    if (selectedBlocks.some(b => b.id === block.id)) return;
    setSelectedBlocks([...selectedBlocks, block]);
    setFeedback('');
  };

  const removeBlock = (idx) => {
    const updated = [...selectedBlocks];
    updated.splice(idx, 1);
    setSelectedBlocks(updated);
    setFeedback('');
  };

  const verifyCode = () => {
    // Correct sequence is b1, b2, b3, b4
    const isCorrectLen = selectedBlocks.length === 4;
    const isCorrectSequence = isCorrectLen &&
      selectedBlocks[0].id === 'b1' &&
      selectedBlocks[1].id === 'b2' &&
      selectedBlocks[2].id === 'b3' &&
      selectedBlocks[3].id === 'b4';

    if (isCorrectSequence) {
      setFeedback('🎉 Correct! Your code sequence matches the flowchart structure perfectly.');
      setCompleted(true);
    } else {
      // Find the first error
      if (selectedBlocks.some(b => !b.isCorrect)) {
        const wrongBlock = selectedBlocks.find(b => !b.isCorrect);
        setFeedback(`❌ Error: block "${wrongBlock.code}" is incorrect. ${wrongBlock.reason || ''}`);
      } else {
        setFeedback('❌ Error: The logic sequence is incorrect or incomplete. Review block ordering and indentations.');
      }
    }
  };

  const runScenario = (isRaining) => {
    if (!completed) return;
    if (isRaining) {
      setScenarioOutput('stay_inside: "Stay inside!"');
    } else {
      setScenarioOutput('go_outside: "Go outside!"');
    }
  };

  const resetActivity = () => {
    setSelectedBlocks([]);
    setFeedback('');
    setCompleted(false);
    setScenarioOutput('');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🔀 Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Flowchart diagram */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Visual Flowchart</h2>
          <p className={styles.panelSubtitle}>Trace the logic path based on weather condition decisions.</p>

          <div className={styles.flowchartVisual}>
            <div className={styles.flowOval}>Start</div>
            <div className={styles.flowArrow}>↓</div>
            <div className={styles.flowDiamond}>
              <span>is_raining?</span>
            </div>
            
            <div className={styles.flowBranches}>
              <div className={styles.flowBranchLeft}>
                <span className={styles.branchLabel}>YES</span>
                <div className={styles.flowArrow}>↓</div>
                <div className={styles.flowRect}>print("Stay inside!")</div>
              </div>
              
              <div className={styles.flowBranchRight}>
                <span className={styles.branchLabel}>NO</span>
                <div className={styles.flowArrow}>↓</div>
                <div className={styles.flowRect}>print("Go outside!")</div>
              </div>
            </div>

            <div className={styles.flowArrow}>↓</div>
            <div className={styles.flowOval}>End</div>
          </div>
        </div>

        {/* Right: Code Builder */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧩 Python Code Constructor</h2>
          <p className={styles.panelSubtitle}>Assemble the correct blocks in sequence. Pay close attention to indent spaces!</p>

          <div className={styles.builderArea}>
            <div className={styles.codeCanvas}>
              <h3>Your Code Output Canvas</h3>
              <div className={styles.canvasLines}>
                {selectedBlocks.map((b, idx) => (
                  <div key={idx} className={styles.canvasBlockLine}>
                    <pre><code>{b.code}</code></pre>
                    <button className={styles.btnRemove} onClick={() => removeBlock(idx)}>×</button>
                  </div>
                ))}
                {selectedBlocks.length === 0 && (
                  <span className={styles.canvasPlaceholder}>Select blocks from below in order...</span>
                )}
              </div>
            </div>

            <div className={styles.blocksPool}>
              <h3>Blocks Pool</h3>
              <div className={styles.poolGrid}>
                {BLOCKS_POOL.map(b => {
                  const isSelected = selectedBlocks.some(sel => sel.id === b.id);
                  return (
                    <button
                      key={b.id}
                      onClick={() => addBlock(b)}
                      className={`${styles.blockCard} ${isSelected ? styles.blockSelected : ''}`}
                      disabled={isSelected}
                    >
                      <pre><code>{b.code}</code></pre>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={verifyCode}>
              Verify Logic ⚡
            </button>
            <button className={styles.btnReset} onClick={resetActivity}>
              Clear Canvas 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <div className={styles.scenariosArea}>
              <h3>Test Scenarios (Interactive Execution)</h3>
              <div className={styles.scenarioBtns}>
                <button className={styles.btnScenario} onClick={() => runScenario(true)}>
                  🌧️ Run with is_raining = True
                </button>
                <button className={styles.btnScenario} onClick={() => runScenario(false)}>
                  ☀️ Run with is_raining = False
                </button>
              </div>

              {scenarioOutput && (
                <div className={styles.consoleOutput}>
                  <h4>Console output:</h4>
                  <pre><code>{scenarioOutput}</code></pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Before writing code, programmers often map out their logic using a **Flowchart**.
            Diamonds represent decision conditions (evaluated as booleans), while rectangles represent execution commands.
            In Python, we implement branching using `if` and `else` statements.
            Lines of code inside the branch MUST be indented so Python knows they belong inside that block.
          </p>
        </div>
      </footer>
    </div>
  );
}
