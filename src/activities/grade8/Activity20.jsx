import React, { useState } from 'react';
import config from './Activity20.config.json';
import styles from './Activity20.module.css';

export default function Activity20() {
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkAnswers = () => {
    if (q1 === 'river' && q2 === 'land' && q3 === 'context') {
      setFeedback('🎉 Brilliant! You correctly identified the high-attention context keys and resolved the word ambiguity. This dynamic weight mapping allows Large Language Models (LLMs) to represent complex sentence meanings contextually!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some answers are incorrect. Think about which context words have the highest attention weights and clarify the meaning of "bank"!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setQ1('');
    setQ2('');
    setQ3('');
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
        {/* Left Panel: Attention Web Visualizer */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🕸️ Attention Connection Network</h2>
          <p className={styles.panelSubtitle}>Hover over connecting lines to view attention weights from the word <strong>"bank"</strong>:</p>

          <div className={styles.sentenceCanvas}>
            <div className={styles.sentenceLine}>
              <div className={styles.tokenBox}>
                <span className={styles.word}>The</span>
                <span className={styles.weight}>0.05</span>
              </div>
              <div className={styles.tokenBoxActive}>
                <span className={styles.wordActive}>bank</span>
                <span className={styles.weightActive}>Target</span>
              </div>
              <div className={styles.tokenBox}>
                <span className={styles.word}>of</span>
                <span className={styles.weight}>0.02</span>
              </div>
              <div className={styles.tokenBox}>
                <span className={styles.word}>the</span>
                <span className={styles.weight}>0.03</span>
              </div>
              <div className={styles.tokenBoxHighlight}>
                <span className={styles.wordHighlight}>river</span>
                <span className={styles.weightHighlight}>0.85</span>
              </div>
              <div className={styles.tokenBox}>
                <span className={styles.word}>is</span>
                <span className={styles.weight}>0.05</span>
              </div>
              <div className={styles.tokenBoxHighlight}>
                <span className={styles.wordHighlight}>muddy</span>
                <span className={styles.weightHighlight}>0.70</span>
              </div>
            </div>

            <div className={styles.webOverlay}>
              <svg viewBox="0 0 400 100" className={styles.svgOverlay}>
                {/* Lines from bank (X=90, Y=20) to other words */}
                {/* The (X=30) */}
                <line x1="90" y1="20" x2="30" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                {/* of (X=145) */}
                <line x1="90" y1="20" x2="145" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                {/* the (X=195) */}
                <line x1="90" y1="20" x2="195" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                {/* river (X=250) */}
                <line x1="90" y1="20" x2="250" y2="70" stroke="#3b82f6" strokeWidth="4" />
                {/* is (X=305) */}
                <line x1="90" y1="20" x2="305" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                {/* muddy (X=365) */}
                <line x1="90" y1="20" x2="365" y2="70" stroke="#10b981" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Right Panel: Multiple Choice Questions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧠 Self-Attention Diagnostic</h2>
          <p className={styles.panelSubtitle}>Use context weight indicators to answer the questions:</p>

          <div className={styles.quiz}>
            {/* Q1 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>1. Which context word receives the **highest attention weight** (0.85) from "bank"?</p>
              <select value={q1} onChange={(e) => setQ1(e.target.value)} disabled={completed}>
                <option value="">-- Choose Option --</option>
                <option value="the">the</option>
                <option value="river">river</option>
                <option value="muddy">muddy</option>
              </select>
            </div>

            {/* Q2 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>2. Based on this attention context, what is the meaning of "bank" in this sentence?</p>
              <select value={q2} onChange={(e) => setQ2(e.target.value)} disabled={completed}>
                <option value="">-- Choose Option --</option>
                <option value="money">A bank containing money and credit vaults</option>
                <option value="land">A slope of land alongside a river body (water bank)</option>
                <option value="cloud">A storage system for database hosting</option>
              </select>
            </div>

            {/* Q3 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>3. What does the attention layer output to clarify these word relationships?</p>
              <select value={q3} onChange={(e) => setQ3(e.target.value)} disabled={completed}>
                <option value="">-- Choose Option --</option>
                <option value="vowel">A list of all vowels in the sentence</option>
                <option value="context">A context vector built from the weighted sum of surrounding word embeddings</option>
                <option value="count">The character length of the sentence</option>
              </select>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkAnswers}>
                🔬 Run Attention Check
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Challenge 🔄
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
            The **Attention Mechanism** is the core component of modern Transformers.
            It allows natural language models to focus on specific context words when computing representations of query words.
            Rather than relying on fixed dictionary definitions, embeddings adapt dynamically to capture exact meanings based on weighted connections!
          </p>
        </div>
      </footer>
    </div>
  );
}
