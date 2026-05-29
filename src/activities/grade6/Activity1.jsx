import React, { useState } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

const CHALLENGE_SNIPPETS = [
  { id: 's1', code: 'print("Python is simple!")', lang: 'python' },
  { id: 's2', code: 'public static void main(String[] args)', lang: 'other' },
  { id: 's3', code: '# This is a comment', lang: 'python' },
  { id: 's4', code: 'std::cout << "Hi";', lang: 'other' },
  { id: 's5', code: 'x = 5\ny = 10\nprint(x + y)', lang: 'python' },
  { id: 's6', code: 'System.out.println("Java");', lang: 'other' }
];

export default function Activity1() {
  const [sorted, setSorted] = useState({}); // snippetId -> 'python' or 'other'
  const [selectedSnippet, setSelectedSnippet] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const selectSnippet = (snippet) => {
    setSelectedSnippet(snippet);
    setFeedback(`Selected snippet: "${snippet.code}". Assign it to Python or Java/C++ Bins.`);
  };

  const sortSnippet = (targetBin) => {
    if (!selectedSnippet) return;

    const nextSorted = { ...sorted, [selectedSnippet.id]: targetBin };
    setSorted(nextSorted);
    setSelectedSnippet(null);

    // Verify
    const correctCount = CHALLENGE_SNIPPETS.filter(s => nextSorted[s.id] === s.lang).length;
    const totalSorted = Object.keys(nextSorted).length;

    if (totalSorted === CHALLENGE_SNIPPETS.length) {
      if (correctCount === CHALLENGE_SNIPPETS.length) {
        setFeedback('🎉 Outstanding! You sorted all syntax snippets correctly.');
        setCompleted(true);
      } else {
        setFeedback(`❌ Some snippets are misclassified (${correctCount}/${CHALLENGE_SNIPPETS.length} correct). Reset and try again!`);
      }
    } else {
      setFeedback(`Sorted! ${CHALLENGE_SNIPPETS.length - totalSorted} snippets remaining.`);
    }
  };

  const resetActivity = () => {
    setSorted({});
    setSelectedSnippet(null);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🐍 Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Code Comparison */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔍 Language Comparison</h2>
          <p className={styles.panelSubtitle}>Look at how different programming languages print a simple message:</p>

          <div className={styles.codeComparison}>
            <div className={styles.codeBlock}>
              <h4>🐍 Python</h4>
              <pre><code>print("Hello World!")</code></pre>
            </div>

            <div className={styles.codeBlock}>
              <h4>☕ Java</h4>
              <pre><code>{`public class Main {
  public static void main(String[] args) {
    System.out.println("Hello World!");
  }
}`}</code></pre>
            </div>

            <div className={styles.codeBlock}>
              <h4>⚙️ C++</h4>
              <pre><code>{`#include <iostream>
int main() {
  std::cout << "Hello World!";
  return 0;
}`}</code></pre>
            </div>
          </div>
        </div>

        {/* Right: Interactive Sorting Game */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Syntax Sorting Game</h2>
          <p className={styles.panelSubtitle}>Identify Python's clean syntax versus verbose C++/Java boilerplate structures.</p>

          <div className={styles.gameArea}>
            <div className={styles.snippetsPool}>
              <h3>Snippets to Sort</h3>
              <div className={styles.poolGrid}>
                {CHALLENGE_SNIPPETS.map(s => {
                  const isSorted = sorted[s.id] !== undefined;
                  if (isSorted) return null;
                  return (
                    <button
                      key={s.id}
                      onClick={() => selectSnippet(s)}
                      className={`${styles.snippetCard} ${selectedSnippet?.id === s.id ? styles.selectedSnippet : ''}`}
                    >
                      <pre><code>{s.code}</code></pre>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.binsRow}>
              <div className={styles.bin} onClick={() => sortSnippet('python')}>
                <h3>🐍 Python Bin</h3>
                <div className={styles.binContent}>
                  {CHALLENGE_SNIPPETS.filter(s => sorted[s.id] === 'python').map(s => (
                    <span key={s.id} className={styles.placedLabel}>Code Snippet</span>
                  ))}
                </div>
              </div>

              <div className={styles.bin} onClick={() => sortSnippet('other')}>
                <h3>⚙️ Java/C++ Bin</h3>
                <div className={styles.binContent}>
                  {CHALLENGE_SNIPPETS.filter(s => sorted[s.id] === 'other').map(s => (
                    <span key={s.id} className={styles.placedLabel}>Code Snippet</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset Game 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🐍🚀✨</div>
            <h2>Syntax Sorcerer!</h2>
            <p>You successfully identified Python's minimalist, English-like syntax from complex boilerplate languages!</p>
            <button className={styles.btnResetGame} onClick={resetActivity}>
              Play Again 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Python** is an interpreted high-level language created by Guido van Rossum in 1991.
            Its primary goal is **code readability**, using indentation block controls (whitespace) instead of semicolons and curly braces. This makes it the leading choice for beginners, machine learning engineers, and data scientists!
          </p>
        </div>
      </footer>
    </div>
  );
}
