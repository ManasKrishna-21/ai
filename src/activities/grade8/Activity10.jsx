import React, { useState } from 'react';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

// 3x3 Cross-Attention Grid:
// Columns (English): [0: the, 1: red, 2: robot]
// Rows (French):    [0: le, 1: robot, 2: rouge]
// Correct target alignments:
// - the (0) -> le (0)
// - red (1) -> rouge (2)
// - robot (2) -> robot (1)

export default function Activity10() {
  const [matrix, setMatrix] = useState([
    [false, false, false], // Row 0: le
    [false, false, false], // Row 1: robot
    [false, false, false]  // Row 2: rouge
  ]);

  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const toggleCell = (r, c) => {
    if (completed) return;
    const newMatrix = matrix.map((row, rIdx) =>
      row.map((val, cIdx) => (rIdx === r && cIdx === c ? !val : val))
    );
    setMatrix(newMatrix);
  };

  const verifyTranslation = () => {
    // Check if the three correct pairs are true, and all other cells are false
    const match0_0 = matrix[0][0]; // the -> le
    const match1_2 = matrix[1][2]; // robot -> robot
    const match2_1 = matrix[2][1]; // red -> rouge

    let otherActive = false;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if ((r === 0 && c === 0) || (r === 1 && c === 2) || (r === 2 && c === 1)) {
          continue;
        }
        if (matrix[r][c]) {
          otherActive = true;
        }
      }
    }

    if (match0_0 && match1_2 && match2_1 && !otherActive) {
      setFeedback('🎉 Absolutely correct! You aligned "the ➔ le", "red ➔ rouge" (adjective shifts to end), and "robot ➔ robot". This attention matrix allows models to dynamically reorder sentence word sequences for accurate grammar translation!');
      setCompleted(true);
    } else {
      setFeedback('❌ Alignment matrix is incorrect. Remember: in French, adjectives like "rouge" come after nouns. So "red" (Col 1) maps to "rouge" (Row 2)!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setMatrix([
      [false, false, false],
      [false, false, false],
      [false, false, false]
    ]);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>💬 Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Translation Source and Target */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🌐 Sequence Reordering Dilemma</h2>
          <p className={styles.panelSubtitle}>English and French express descriptors in different orders:</p>

          <div className={styles.phraseCompare}>
            <div className={styles.phraseBox}>
              <span className={styles.langTag}>English (Source)</span>
              <div className={styles.tokensLine}>
                <span className={styles.token}>the</span>
                <span className={styles.tokenHighlight}>red</span>
                <span className={styles.token}>robot</span>
              </div>
            </div>
            <div className={styles.phraseBox}>
              <span className={styles.langTag}>French (Target)</span>
              <div className={styles.tokensLine}>
                <span className={styles.token}>le</span>
                <span className={styles.token}>robot</span>
                <span className={styles.tokenHighlight}>rouge</span>
              </div>
            </div>
          </div>

          <div className={styles.ruleCard}>
            <h4>⚠️ Attention Re-ordering:</h4>
            <p className={styles.panelSubtitle}>
              Notice how the adjective <strong>"red"</strong> (2nd word in English) shifts to the end as <strong>"rouge"</strong> (3rd word in French) after <strong>"robot"</strong>.
            </p>
          </div>
        </div>

        {/* Right Panel: Cross-Attention Grid */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🕸️ Cross-Attention Alignment Matrix</h2>
          <p className={styles.panelSubtitle}>Click grid intersections to align English columns to French rows:</p>

          <div className={styles.matrixContainer}>
            <table className={styles.attentionTable}>
              <thead>
                <tr>
                  <th></th>
                  <th>the <br /><small>(Col 0)</small></th>
                  <th>red <br /><small>(Col 1)</small></th>
                  <th>robot <br /><small>(Col 2)</small></th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'le (Row 0)', rIdx: 0 },
                  { label: 'robot (Row 1)', rIdx: 1 },
                  { label: 'rouge (Row 2)', rIdx: 2 }
                ].map(row => (
                  <tr key={row.rIdx}>
                    <td className={styles.rowLabel}>{row.label}</td>
                    {matrix[row.rIdx].map((val, cIdx) => (
                      <td key={cIdx} className={styles.cellTd}>
                        <button
                          onClick={() => toggleCell(row.rIdx, cIdx)}
                          className={`${styles.cellBtn} ${val ? styles.cellBtnActive : ''}`}
                          disabled={completed}
                        >
                          {val ? '1.0' : '0.0'}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyTranslation}>
                🔬 Translate Sequence
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Alignment 🔄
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
            Sequence-to-sequence translation models use **Attention Layers** to decide which parts of the input sentence to focus on for each output word.
            Instead of translating word-for-word, the attention mechanism builds a 2D weight matrix linking tokens across languages, enabling accurate reordering of adjectives, nouns, and verbs!
          </p>
        </div>
      </footer>
    </div>
  );
}
