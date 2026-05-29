import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

const DATA_TARGETS = {
  apples: 5,
  bananas: 8,
  oranges: 4
};

export default function Activity10() {
  const { markComplete } = useProgress(config.id);

  const [values, setValues] = useState({
    apples: 0,
    bananas: 0,
    oranges: 0
  });
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleIncrement = (fruit) => {
    setValues(prev => ({
      ...prev,
      [fruit]: Math.min(prev[fruit] + 1, 10)
    }));
    setFeedback(null);
  };

  const handleDecrement = (fruit) => {
    setValues(prev => ({
      ...prev,
      [fruit]: Math.max(prev[fruit] - 1, 0)
    }));
    setFeedback(null);
  };

  const handleVerify = () => {
    const isCorrect = 
      values.apples === DATA_TARGETS.apples &&
      values.bananas === DATA_TARGETS.bananas &&
      values.oranges === DATA_TARGETS.oranges;

    if (isCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Brilliant! The bar chart matches the table data exactly. Dashboard generated!' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'The dashboard values do not match the fruit count table. Check each fruit bar height!' 
      });
    }
  };

  const handleReset = () => {
    setValues({ apples: 0, bananas: 0, oranges: 0 });
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Data Dashboard Complete! 🎉</h2>
            <p>You converted raw data tables into an accurate interactive bar chart dashboard.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Use the controls below to adjust the bar values to match the Fruit Log table.</p>
      </div>

      <div className={styles.workspace}>
        {/* Left: Table Section */}
        <div className={styles.tableSection}>
          <div className={styles.tableTitle}>Weekly Fruit Log 🍎</div>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Fruit</th>
                <th>Eaten Count</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Apples 🍎</td>
                <td>{DATA_TARGETS.apples}</td>
              </tr>
              <tr>
                <td>Bananas 🍌</td>
                <td>{DATA_TARGETS.bananas}</td>
              </tr>
              <tr>
                <td>Oranges 🍊</td>
                <td>{DATA_TARGETS.oranges}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Right: Chart Section */}
        <div className={styles.chartSection}>
          <div className={styles.tableTitle}>Live Dashboard View</div>
          
          <div className={styles.chartContainer}>
            <span className={styles.yAxisLabel}>Count</span>
            
            {/* Apple Bar */}
            <div className={styles.barWrapper}>
              <div 
                className={`${styles.bar} styles.apples`}
                style={{ height: `${values.apples * 15}px`, backgroundColor: '#f87171' }}
              >
                <span className={styles.barValue}>{values.apples}</span>
              </div>
              <span className={styles.barLabel}>Apples</span>
              <div className={styles.adjusterButtons}>
                <button className={styles.adjBtn} onClick={() => handleDecrement('apples')}>-</button>
                <button className={styles.adjBtn} onClick={() => handleIncrement('apples')}>+</button>
              </div>
            </div>

            {/* Banana Bar */}
            <div className={styles.barWrapper}>
              <div 
                className={`${styles.bar} styles.bananas`}
                style={{ height: `${values.bananas * 15}px`, backgroundColor: '#fbbf24' }}
              >
                <span className={styles.barValue}>{values.bananas}</span>
              </div>
              <span className={styles.barLabel}>Bananas</span>
              <div className={styles.adjusterButtons}>
                <button className={styles.adjBtn} onClick={() => handleDecrement('bananas')}>-</button>
                <button className={styles.adjBtn} onClick={() => handleIncrement('bananas')}>+</button>
              </div>
            </div>

            {/* Orange Bar */}
            <div className={styles.barWrapper}>
              <div 
                className={`${styles.bar} styles.oranges`}
                style={{ height: `${values.oranges * 15}px`, backgroundColor: '#fb923c' }}
              >
                <span className={styles.barValue}>{values.oranges}</span>
              </div>
              <span className={styles.barLabel}>Oranges</span>
              <div className={styles.adjusterButtons}>
                <button className={styles.adjBtn} onClick={() => handleDecrement('oranges')}>-</button>
                <button className={styles.adjBtn} onClick={() => handleIncrement('oranges')}>+</button>
              </div>
            </div>
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Generate Dashboard</button>
        </div>
      </div>
    </div>
  );
}
