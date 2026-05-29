import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity12.config.json';
import styles from './Activity12.module.css';

export default function Activity12() {
  const { markComplete } = useProgress(config.id);

  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  // Criteria checks
  const hasMinLength = password.length >= 8;
  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  const metCount = [hasMinLength, hasCapital, hasNumber, hasSymbol].filter(Boolean).length;

  let strengthLabel = 'Very Weak';
  let fillClass = styles.weak;
  let fillWidth = '10%';

  if (metCount === 1) {
    strengthLabel = 'Weak';
    fillClass = styles.weak;
    fillWidth = '25%';
  } else if (metCount === 2) {
    strengthLabel = 'Medium';
    fillClass = styles.medium;
    fillWidth = '50%';
  } else if (metCount === 3) {
    strengthLabel = 'Strong';
    fillClass = styles.strong;
    fillWidth = '75%';
  } else if (metCount === 4) {
    strengthLabel = 'Very Strong 🛡️';
    fillClass = styles.strong;
    fillWidth = '100%';
  }

  const handleVerify = () => {
    if (metCount === 4) {
      setFeedback({ type: 'success', msg: '🎉 Success! Your password meets all security requirements.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Password strength is insufficient! Complete all checklist items to secure your account.' 
      });
    }
  };

  const handleReset = () => {
    setPassword('');
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Account Secured! 🎉</h2>
            <p>You created a highly secure password that satisfies all conditional validation criteria.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Type a password that meets all 4 security criteria blocks.</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.inputSection}>
          <label className={styles.label} htmlFor="password-input">Create Password</label>
          <input
            id="password-input"
            type="text"
            className={styles.pwdInput}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setFeedback(null);
            }}
            placeholder="Type password here..."
          />
        </div>

        <div style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
            <span>Strength:</span>
            <span>{strengthLabel}</span>
          </div>
          <div className={styles.strengthBar}>
            <div 
              className={`${styles.strengthFill} ${fillClass}`}
              style={{ width: fillWidth }}
            />
          </div>
        </div>

        <div className={styles.checklist}>
          <div className={`${styles.checkItem} ${hasMinLength ? styles.met : ''}`}>
            <span className={styles.icon}>{hasMinLength ? '🟢' : '⚪'}</span>
            <span>At least 8 characters long</span>
          </div>
          <div className={`${styles.checkItem} ${hasCapital ? styles.met : ''}`}>
            <span className={styles.icon}>{hasCapital ? '🟢' : '⚪'}</span>
            <span>At least one capital letter (A-Z)</span>
          </div>
          <div className={`${styles.checkItem} ${hasNumber ? styles.met : ''}`}>
            <span className={styles.icon}>{hasNumber ? '🟢' : '⚪'}</span>
            <span>At least one number (0-9)</span>
          </div>
          <div className={`${styles.checkItem} ${hasSymbol ? styles.met : ''}`}>
            <span className={styles.icon}>{hasSymbol ? '🟢' : '⚪'}</span>
            <span>At least one special symbol (!, @, #, etc.)</span>
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleVerify}>Save Password</button>
        </div>
      </div>
    </div>
  );
}
