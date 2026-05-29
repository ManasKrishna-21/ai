import React, { useState } from 'react';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

export default function Activity10() {
  const [selectedWord, setSelectedWord] = useState('');
  const [quizChoice, setQuizChoice] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const sentence = "The animal did not cross the street because it was too tired".split(" ");

  // Attention scores depending on which word is hovered/selected
  const getAttentionScore = (word, targetWord) => {
    const lowercaseWord = word.toLowerCase();
    const lowercaseTarget = targetWord.toLowerCase();

    if (lowercaseWord === 'it') {
      if (lowercaseTarget === 'animal') return 0.72;
      if (lowercaseTarget === 'it') return 1.0;
      if (lowercaseTarget === 'tired') return 0.15;
      if (lowercaseTarget === 'street') return 0.08;
      return 0.01;
    }
    if (lowercaseWord === 'tired') {
      if (lowercaseTarget === 'animal') return 0.65;
      if (lowercaseTarget === 'tired') return 1.0;
      return 0.02;
    }
    if (lowercaseWord === 'animal') {
      if (lowercaseTarget === 'animal') return 1.0;
      if (lowercaseTarget === 'cross') return 0.35;
      return 0.02;
    }
    // Default self-attention fallback
    return lowercaseWord === lowercaseTarget ? 1.0 : 0.05;
  };

  const handleVerify = () => {
    if (quizChoice === 'animal') {
      setFeedback('🎉 Transformer mapping verified! Self-attention weights for the pronoun "it" focus heavily on "animal" (72% attention weight) rather than "street" (8%). This contextual binding allows transformers to resolve ambiguous references dynamically!');
      setCompleted(true);
    } else {
      setFeedback('❌ Quiz selection incorrect. Ask yourself: Who was too tired to cross? Map the pronoun "it" to the correct subject noun.');
    }
  };

  const resetActivity = () => {
    setSelectedWord('');
    setQuizChoice('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🧠 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Attention map viewer */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📡 Self-Attention Sentence Matrix</h2>
            <span className={styles.hintLabel}>🖱️ Hover or Click a word to view attention weights:</span>
          </div>

          <div className={styles.sentenceBox}>
            {sentence.map((word, idx) => {
              const weight = selectedWord ? getAttentionScore(selectedWord, word) : 0;
              // style background based on weight
              const bgAlpha = weight > 0 ? Math.min(weight, 0.8) : 0;

              return (
                <span
                  key={idx}
                  onClick={() => setSelectedWord(word)}
                  className={`${styles.wordSpan} ${selectedWord === word ? styles.wordSelected : ''}`}
                  style={{
                    backgroundColor: bgAlpha > 0 ? `rgba(59, 130, 246, ${bgAlpha})` : 'transparent',
                    borderBottom: bgAlpha > 0.5 ? '2px solid #3b82f6' : 'none'
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>

          {selectedWord && (
            <div className={styles.weightsLegend}>
              <span>Selected Focus Token: <strong>"{selectedWord}"</strong></span>
              <div className={styles.weightsGrid}>
                {sentence.map((word, idx) => {
                  const weight = getAttentionScore(selectedWord, word);
                  if (weight < 0.05) return null;
                  return (
                    <div key={idx} className={styles.weightItem}>
                      <code>{word}</code>
                      <span>{(weight * 100).toFixed(0)}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel: Verification */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Reference Resolution Quiz</h2>
          <p className={styles.panelSubtitle}>Based on attention coefficients, complete the following mapping:</p>

          <div className={styles.quizBox}>
            <p className={styles.questionText}>
              In the sentence: <em>"The animal did not cross the street because <strong>it</strong> was too tired"</em>, what noun does the pronoun <strong>"it"</strong> reference?
            </p>

            <div className={styles.options}>
              <label className={styles.optLabel}>
                <input type="radio" name="ref" value="street" checked={quizChoice === 'street'} onChange={() => setQuizChoice('street')} disabled={completed} />
                <span>The Street</span>
              </label>
              <label className={styles.optLabel}>
                <input type="radio" name="ref" value="animal" checked={quizChoice === 'animal'} onChange={() => setQuizChoice('animal')} disabled={completed} />
                <span>The Animal</span>
              </label>
              <label className={styles.optLabel}>
                <input type="radio" name="ref" value="tired" checked={quizChoice === 'tired'} onChange={() => setQuizChoice('tired')} disabled={completed} />
                <span>Tiredness</span>
              </label>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify} disabled={!quizChoice}>
                🔬 Verify Attention Link
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Lesson 🔄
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
            **Self-Attention Mechanisms** allow transformer layers to evaluate how words relate to other tokens within the same sequence.
            By calculating correlation weights, the model creates contextual vectors that resolve pronouns, track sentiment, and build syntactic meaning.
          </p>
        </div>
      </footer>
    </div>
  );
}
