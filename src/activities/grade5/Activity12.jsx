import React, { useState, useMemo } from 'react';
import config from './Activity12.config.json';
import styles from './Activity12.module.css';

export default function Activity12() {
  const [bits, setBits] = useState([0, 0, 0, 0]); // Represents place values 8, 4, 2, 1
  const [challengeStep, setChallengeStep] = useState(1); // 1: Target 13, 2: Target 7, 3: Addition, 4: Completed
  const [userAdditionSum, setUserAdditionSum] = useState(''); // Text input for binary addition
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const decimalValue = useMemo(() => {
    return bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3] * 1;
  }, [bits]);

  const toggleBit = (index) => {
    const updated = [...bits];
    updated[index] = updated[index] === 0 ? 1 : 0;
    setBits(updated);
    setFeedback('');
  };

  const checkRepresentation = () => {
    if (challengeStep === 1) {
      if (decimalValue === 13) {
        setFeedback('🎉 Correct! 1101 is 13 (8 + 4 + 1).');
        setChallengeStep(2);
        setBits([0, 0, 0, 0]);
      } else {
        setFeedback(`❌ Not yet. You represented ${decimalValue}. Try to make 13!`);
      }
    } else if (challengeStep === 2) {
      if (decimalValue === 7) {
        setFeedback('🎉 Correct! 0111 is 7 (4 + 2 + 1).');
        setChallengeStep(3);
      } else {
        setFeedback(`❌ Not yet. You represented ${decimalValue}. Try to make 7!`);
      }
    }
  };

  const checkAddition = () => {
    // Challenge: Add 0101 (5) + 0011 (3). The correct answer is 1000 (8).
    const answer = userAdditionSum.trim();
    if (answer === '1000') {
      setFeedback('🎉 Correct! 0101 (5) + 0011 (3) = 1000 (8).');
      setChallengeStep(4);
      setCompleted(true);
    } else {
      setFeedback('❌ Incorrect. Let\'s convert to decimal to help: 5 + 3 = 8. What is 8 in 4-bit binary?');
    }
  };

  const resetActivity = () => {
    setBits([0, 0, 0, 0]);
    setChallengeStep(1);
    setUserAdditionSum('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🔢 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Binary Converter */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💡 Bitboard Console</h2>
          <p className={styles.panelSubtitle}>Toggle the bits to turn the values ON (1) or OFF (0).</p>

          <div className={styles.bitboard}>
            {bits.map((bit, idx) => {
              const placeValue = Math.pow(2, 3 - idx);
              return (
                <div key={idx} className={styles.bitColumn}>
                  <span className={styles.placeLabel}>{placeValue}s place</span>
                  <button
                    className={`${styles.bitBtn} ${bit === 1 ? styles.bitBtnOn : ''}`}
                    onClick={() => toggleBit(idx)}
                  >
                    {bit}
                  </button>
                  <span className={styles.mathLabel}>
                    {bit} × {placeValue}
                  </span>
                </div>
              );
            })}
          </div>

          <div className={styles.totalBox}>
            <span>Decimal Total:</span>
            <strong className={styles.totalValue}>{decimalValue}</strong>
          </div>
        </div>

        {/* Right Side: Mission challenges */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎯 Challenge Missions</h2>
          
          {challengeStep === 1 && (
            <div className={styles.challengeBox}>
              <h3>Mission 1: Represent 13</h3>
              <p>Turn ON the correct bits on the left to make the decimal total equal <strong>13</strong>.</p>
              <button className={styles.btnPrimary} onClick={checkRepresentation}>
                Verify 13
              </button>
            </div>
          )}

          {challengeStep === 2 && (
            <div className={styles.challengeBox}>
              <h3>Mission 2: Represent 7</h3>
              <p>Turn ON the correct bits on the left to make the decimal total equal <strong>7</strong>.</p>
              <button className={styles.btnPrimary} onClick={checkRepresentation}>
                Verify 7
              </button>
            </div>
          )}

          {challengeStep === 3 && (
            <div className={styles.challengeBox}>
              <h3>Mission 3: Binary Addition</h3>
              <p>Solve the following binary sum:</p>
              <div className={styles.mathSum}>
                <code>  0101  (5)</code><br />
                <code>+ 0011  (3)</code><br />
                <hr className={styles.sumLine} />
              </div>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  value={userAdditionSum}
                  onChange={(e) => setUserAdditionSum(e.target.value)}
                  placeholder="Enter 4-bit binary sum (e.g. 1001)"
                  className={styles.input}
                />
                <button className={styles.btnPrimary} onClick={checkAddition}>
                  Check Answer
                </button>
              </div>
            </div>
          )}

          {challengeStep === 4 && (
            <div className={styles.challengeBox}>
              <h3 className={styles.successText}>🎉 All Missions Complete!</h3>
              <p>You converted decimal values to binary and completed a binary addition problem with carry bits!</p>
              <button className={styles.btnReset} onClick={resetActivity}>
                Restart 🔄
              </button>
            </div>
          )}

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Computers store data using millions of tiny switches called **transistors**.
            A transistor can either be OFF (**0**) or ON (**1**). This base-2 system is called **Binary**.
            By using place values that double (1, 2, 4, 8, 16...), any decimal number can be represented and computed using only 1s and 0s!
          </p>
        </div>
      </footer>
    </div>
  );
}
