import React, { useState } from 'react';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const INITIAL_WORDS = [
  { id: 1, text: 'The', type: 'stopword' },
  { id: 2, text: 'quick', type: 'content' },
  { id: 3, text: 'red', type: 'content' },
  { id: 4, text: 'robot', type: 'content' },
  { id: 5, text: 'is', type: 'stopword' },
  { id: 6, text: 'cleaning', type: 'content' },
  { id: 7, text: 'a', type: 'stopword' },
  { id: 8, text: 'desk', type: 'content' }
];

export default function Activity5() {
  const [selectedWord, setSelectedWord] = useState(null);
  const [stopwords, setStopwords] = useState([]);
  const [contentTokens, setContentTokens] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Remaining words in source line
  const remainingWords = INITIAL_WORDS.filter(
    w => !stopwords.includes(w.id) && !contentTokens.includes(w.id)
  );

  const moveToStopwords = () => {
    if (!selectedWord) return;
    setStopwords(prev => [...prev, selectedWord.id]);
    setSelectedWord(null);
  };

  const moveToContent = () => {
    if (!selectedWord) return;
    setContentTokens(prev => [...prev, selectedWord.id]);
    setSelectedWord(null);
  };

  const verifyTokens = () => {
    if (remainingWords.length > 0) {
      setFeedback('⚠️ Some words are still sitting in the main sentence query. Categorize all of them!');
      return;
    }

    const correctStopwords = stopwords.every(id => {
      const w = INITIAL_WORDS.find(word => word.id === id);
      return w.type === 'stopword';
    }) && stopwords.length === 3;

    const correctContent = contentTokens.every(id => {
      const w = INITIAL_WORDS.find(word => word.id === id);
      return w.type === 'content';
    }) && contentTokens.length === 5;

    if (correctStopwords && correctContent) {
      setFeedback('🎉 Absolutely brilliant! You successfully filtered the stopwords ("The", "is", "a") from the query, leaving a clean semantic content vector: ["quick", "red", "robot", "cleaning", "desk"]!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some tokens are categorized incorrectly. Think about which words carry the core meaning (content) vs. grammatical structure (stopwords).');
    }
  };

  const resetActivity = () => {
    setStopwords([]);
    setContentTokens([]);
    setSelectedWord(null);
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
        {/* Left Panel: Clickable sentence */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📄 Raw Sentence Query</h2>
          <p className={styles.panelSubtitle}>Click a word, then move it to the correct box below:</p>

          <div className={styles.sentenceLine}>
            {remainingWords.length > 0 ? (
              remainingWords.map(w => (
                <button
                  key={w.id}
                  onClick={() => setSelectedWord(w)}
                  className={`${styles.wordBtn} ${selectedWord?.id === w.id ? styles.wordBtnActive : ''}`}
                  disabled={completed}
                >
                  {w.text}
                </button>
              ))
            ) : (
              <span className={styles.emptySentence}>All words categorized! 📦</span>
            )}
          </div>

          <div className={styles.actionsConsole}>
            <button
              onClick={moveToStopwords}
              className={styles.actionBtnStop}
              disabled={!selectedWord || completed}
            >
              🗑️ Move to Stopwords
            </button>
            <button
              onClick={moveToContent}
              className={styles.actionBtnContent}
              disabled={!selectedWord || completed}
            >
              📦 Move to Content
            </button>
          </div>
        </div>

        {/* Right Panel: Buckets */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗳️ Token Classification Buckets</h2>
          <p className={styles.panelSubtitle}>Sort grammar particles away from core keywords:</p>

          <div className={styles.bucketsContainer}>
            {/* Stopwords */}
            <div className={styles.bucket}>
              <h4>🗑️ Stopwords (Grammar Filler)</h4>
              <div className={styles.bucketWords}>
                {stopwords.map(id => {
                  const w = INITIAL_WORDS.find(word => word.id === id);
                  return <span key={id} className={styles.bucketStop}>{w.text}</span>;
                })}
              </div>
            </div>

            {/* Content words */}
            <div className={styles.bucket}>
              <h4>🏷️ Content Tokens (Semantic Meaning)</h4>
              <div className={styles.bucketWords}>
                {contentTokens.map(id => {
                  const w = INITIAL_WORDS.find(word => word.id === id);
                  return <span key={id} className={styles.bucketContent}>{w.text}</span>;
                })}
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
              <button className={styles.btnVerify} onClick={verifyTokens}>
                🔬 Verify Classified Tokens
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
            **Tokenization** cuts raw text paragraphs into individual words (tokens).
            To save memory and optimize model accuracy, NLP pipelines filter out **stopwords**—highly repetitive grammatical connectors like *the, is, a, and, of*—since they do not provide specific topic context.
            This leaves a sparse list of high-value semantic terms that outline the true intent of the user!
          </p>
        </div>
      </footer>
    </div>
  );
}
