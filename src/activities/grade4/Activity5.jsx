import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const ROUNDS = [
  {
    cipher: "CAT",
    key: "+1",
    correctAnswer: "DBU"
  },
  {
    cipher: "ROBOT",
    key: "+2",
    correctAnswer: "TQDQV"
  },
  {
    cipher: "SAFE",
    key: "-1",
    correctAnswer: "RZED"
  }
];

export default function Activity5() {
  const { markComplete } = useProgress(config.id);

  const [currentRound, setCurrentRound] = useState(0);
  const [inputs, setInputs] = useState(Array(ROUNDS[currentRound].cipher.length).fill(''));
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const roundData = ROUNDS[currentRound];
  const alphabet = "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z";

  const handleInputChange = (e, index) => {
    const val = e.target.value.toUpperCase().slice(0, 1);
    setInputs(prev => {
      const updated = [...prev];
      updated[index] = val;
      return updated;
    });
    setFeedback(null);
  };

  const handleVerify = () => {
    const userAns = inputs.join('');
    const correctAns = roundData.correctAnswer.replace(/\s+/g, ''); // strip spaces in correct answer if any

    if (userAns === correctAns) {
      setFeedback({ type: 'success', msg: '🎉 Success! Message Decrypted correctly.' });
      setTimeout(() => {
        if (currentRound < ROUNDS.length - 1) {
          const nextRound = currentRound + 1;
          setCurrentRound(nextRound);
          setInputs(Array(ROUNDS[nextRound].cipher.length).fill(''));
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Incorrect decryption. Try counting the letters again using the alphabet helper!' 
      });
    }
  };

  const handleReset = () => {
    setInputs(Array(roundData.cipher.length).fill(''));
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Cryptographer Master! 🎉</h2>
            <p>You decrypted all secret messages using shift ciphers successfully.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Decrypt the cipher text using the shift key value.</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.cipherCard}>
          <div className={styles.keyBadge}>Key Shift: {roundData.key}</div>
          <div className={styles.cipherText}>{roundData.cipher}</div>
          
          <div className={styles.decoderGrid}>
            {Array.from(roundData.cipher).map((char, idx) => (
              <input
                key={idx}
                type="text"
                className={styles.letterInput}
                value={inputs[idx] || ''}
                onChange={(e) => handleInputChange(e, idx)}
              />
            ))}
          </div>

          <div className={styles.alphabetHelper}>
            {alphabet}
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleVerify}>Decrypt Word</button>
        </div>
      </div>
    </div>
  );
}
