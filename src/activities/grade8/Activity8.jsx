import React, { useState } from 'react';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

export default function Activity8() {
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkAnswers = () => {
    if (q1 === 'robot' && q2 === '1' && q3 === 'clean') {
      setFeedback('🎉 Correct! Since "robot" appears in both documents (DF=2), it provides zero distinguishing power. Words like "clean" (DF=1) receive higher TF-IDF weights, making it easy for search engines and models to identify Doc A\'s specific topic!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some answers are incorrect. Review the document lists and think about which words are unique vs. shared!');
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
        {/* Left Panel: Document Library */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Document Library</h2>
          <p className={styles.panelSubtitle}>Observe our small corpus consisting of two document text files:</p>

          <div className={styles.docsContainer}>
            <div className={styles.docCard}>
              <span className={styles.docLabel}>Doc A</span>
              <p className={styles.docText}>"robot clean"</p>
            </div>
            <div className={styles.docCard}>
              <span className={styles.docLabel}>Doc B</span>
              <p className={styles.docText}>"robot charge"</p>
            </div>
          </div>

          <div className={styles.statsCard}>
            <h4>📊 Word Occurrence Summary:</h4>
            <ul>
              <li><code>robot</code>: Appears in <strong>2</strong> documents (Doc A, Doc B)</li>
              <li><code>clean</code>: Appears in <strong>1</strong> document (Doc A)</li>
              <li><code>charge</code>: Appears in <strong>1</strong> document (Doc B)</li>
            </ul>
          </div>
        </div>

        {/* Right Panel: Multiple Choice Questions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧠 TF-IDF Diagnostic Quiz</h2>
          <p className={styles.panelSubtitle}>Answer the questions based on the document dataset above:</p>

          <div className={styles.quiz}>
            {/* Q1 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>1. Which term is the <strong>least useful</strong> to distinguish these documents because it is shared everywhere?</p>
              <div className={styles.options}>
                {['robot', 'clean', 'charge'].map(opt => (
                  <button
                    key={opt}
                    onClick={() => setQ1(opt)}
                    className={`${styles.optBtn} ${q1 === opt ? styles.optBtnActive : ''}`}
                    disabled={completed}
                  >
                    <code>{opt}</code>
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>2. What is the <strong>Document Frequency (DF)</strong> of the word <code>clean</code>?</p>
              <div className={styles.options}>
                {['0', '1', '2'].map(opt => (
                  <button
                    key={opt}
                    onClick={() => setQ2(opt)}
                    className={`${styles.optBtn} ${q2 === opt ? styles.optBtnActive : ''}`}
                    disabled={completed}
                  >
                    {opt} {opt === '1' ? '(appears in Doc A)' : opt === '2' ? '(appears in both)' : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div className={styles.questionCard}>
              <p className={styles.qText}>3. In TF-IDF, which term will get a <strong>HIGHER importance score</strong> for Document A?</p>
              <div className={styles.options}>
                {['robot', 'clean'].map(opt => (
                  <button
                    key={opt}
                    onClick={() => setQ3(opt)}
                    className={`${styles.optBtn} ${q3 === opt ? styles.optBtnActive : ''}`}
                    disabled={completed}
                  >
                    <code>{opt}</code>
                  </button>
                ))}
              </div>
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
                🔬 Verify TF-IDF Logic
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Quiz 🔄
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
            **TF-IDF (Term Frequency-Inverse Document Frequency)** is a numerical statistic intended to reflect how important a word is to a document in a collection or corpus.
            - **Term Frequency (TF)** measures how often a word occurs in a document.
            - **Inverse Document Frequency (IDF)** penalizes words that occur in many documents (like 'robot' or 'the'), making unique key phrases stand out!
          </p>
        </div>
      </footer>
    </div>
  );
}
