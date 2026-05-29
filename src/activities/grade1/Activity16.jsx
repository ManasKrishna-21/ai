import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

const CODE_KEY = {
  'A': '🍎',
  'B': '🦋',
  'C': '🐱',
  'D': '🐶',
  'E': '🐘',
  'F': '🐸',
  'G': '🦒',
  'H': '🐴',
  'I': '🍦',
  'O': '🦉',
  'P': '🍕',
  'T': '🐢',
  'U': '☂️',
  'W': '🍉'
};

const LEVELS = [
  "CAT",
  "DOG",
  "BUG"
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Activity16() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const targetWord = LEVELS[currentLevel] || "";
  
  const handleKeyClick = (letter) => {
    if (guess.length < targetWord.length) {
      setGuess(prev => prev + letter);
    }
  };

  const handleClear = () => {
    setGuess("");
    setFeedback(null);
  };

  useEffect(() => {
    if (guess.length === targetWord.length && targetWord.length > 0) {
      if (guess === targetWord) {
        setFeedback({ type: 'success', msg: 'Code broken!' });
        setTimeout(() => {
          if (currentLevel < LEVELS.length - 1) {
            setCurrentLevel(prev => prev + 1);
            setGuess("");
            setFeedback(null);
          } else {
            setIsFinished(true);
            markComplete();
          }
        }, 1500);
      } else {
        setFeedback({ type: 'error', msg: 'Incorrect code. Try again!' });
        setTimeout(() => {
          setGuess("");
          setFeedback(null);
        }, 1500);
      }
    }
  }, [guess, targetWord, currentLevel, markComplete]);

  // Extract just the symbols needed for the key map to keep it simple for Grade 1
  const activeKeys = Object.entries(CODE_KEY).filter(([letter, _]) => {
    return LEVELS.join("").includes(letter);
  });

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {isFinished ? (
          <div className={styles.celebration}>
            <h2>🎉 Master Code Breaker! 🎉</h2>
            <p>You decrypted all the secret messages.</p>
          </div>
        ) : (
          <>
            <div className={styles.keyContainer}>
              <div className={styles.keyTitle}>Secret Code Key</div>
              <div className={styles.keyMap}>
                {activeKeys.map(([letter, icon]) => (
                  <div key={letter} className={styles.keyPair}>
                    <span className={styles.keyIcon}>{icon}</span>
                    <span className={styles.keyLetter}>{letter}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.puzzleArea}>
              
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 1rem 0' }}>Decode the message below:</p>
                
                <div className={styles.secretMessage}>
                  {targetWord.split('').map((letter, i) => (
                    <div key={i} className={styles.secretChar}>
                      <div className={styles.secretIcon}>
                        {CODE_KEY[letter]}
                      </div>
                      <div className={styles.decodedSlot}>
                        {guess[i] || ""}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {feedback && (
                <div className={`${styles.feedback} ${styles[feedback.type]}`}>
                  {feedback.msg}
                </div>
              )}

              <div className={styles.keyboard}>
                {ALPHABET.map(letter => (
                  <button 
                    key={letter} 
                    className={styles.keyBtn}
                    onClick={() => handleKeyClick(letter)}
                    disabled={guess.length >= targetWord.length}
                  >
                    {letter}
                  </button>
                ))}
              </div>
              
              <div className={styles.controls}>
                <button className={`${styles.actionBtn} ${styles.btnClear}`} onClick={handleClear}>
                  Clear
                </button>
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}
