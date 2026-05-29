import React, { useState } from 'react';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

const UNSORTED_LIST = [12, 5, 23, 42, 9, 31, 18, 55, 8, 14];
const SORTED_LIST = [5, 8, 9, 12, 14, 18, 23, 31, 42, 55];
const TARGET = 42;

export default function Activity11() {
  const [searchType, setSearchType] = useState('linear'); // 'linear', 'binary', 'comparison'
  const [linearSteps, setLinearSteps] = useState(0);
  const [linearRevealed, setLinearRevealed] = useState([]); // indices
  const [linearFound, setLinearFound] = useState(false);

  const [binarySteps, setBinarySteps] = useState(0);
  const [binaryLow, setBinaryLow] = useState(0);
  const [binaryHigh, setBinaryHigh] = useState(SORTED_LIST.length - 1);
  const [binaryRevealed, setBinaryRevealed] = useState([]);
  const [binaryFound, setBinaryFound] = useState(false);

  const handleLinearClick = (index) => {
    if (linearFound) return;
    if (linearRevealed.includes(index)) return;

    const nextRevealed = [...linearRevealed, index];
    setLinearRevealed(nextRevealed);
    setLinearSteps(prev => prev + 1);

    if (UNSORTED_LIST[index] === TARGET) {
      setLinearFound(true);
    }
  };

  const handleBinaryClick = (index) => {
    if (binaryFound) return;
    // Check if within current boundaries
    if (index < binaryLow || index > binaryHigh) return;

    setBinarySteps(prev => prev + 1);
    setBinaryRevealed([...binaryRevealed, index]);

    const val = SORTED_LIST[index];
    if (val === TARGET) {
      setBinaryFound(true);
    } else if (val < TARGET) {
      // Target is on the right, cut off left side
      setBinaryLow(index + 1);
    } else {
      // Target is on the left, cut off right side
      setBinaryHigh(index - 1);
    }
  };

  const startBinarySearch = () => {
    setSearchType('binary');
  };

  const startComparison = () => {
    setSearchType('comparison');
  };

  const resetActivity = () => {
    setSearchType('linear');
    setLinearSteps(0);
    setLinearRevealed([]);
    setLinearFound(false);
    setBinarySteps(0);
    setBinaryLow(0);
    setBinaryHigh(SORTED_LIST.length - 1);
    setBinaryRevealed([]);
    setBinaryFound(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>⚡ Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {searchType === 'linear' && (
        <div className={styles.panel}>
          <h2>Part 1: Linear Search Challenge</h2>
          <p>
            Find the target number <strong>{TARGET}</strong> by clicking on the boxes from left to right.
            Since the list is unsorted, we must check each box one-by-one.
          </p>

          <div className={styles.counterRow}>
            <span>Steps / Comparisons: <strong>{linearSteps}</strong></span>
          </div>

          <div className={styles.boxesRow}>
            {UNSORTED_LIST.map((val, idx) => {
              const isRevealed = linearRevealed.includes(idx);
              return (
                <button
                  key={idx}
                  className={`${styles.box} ${isRevealed ? styles.boxRevealed : ''} ${isRevealed && val === TARGET ? styles.boxFound : ''}`}
                  onClick={() => handleLinearClick(idx)}
                >
                  {isRevealed ? val : '?'}
                </button>
              );
            })}
          </div>

          <div className={styles.actionRow}>
            {linearFound ? (
              <button className={styles.btnPrimary} onClick={startBinarySearch}>
                ➡️ Go to Binary Search
              </button>
            ) : (
              <p className={styles.hint}>Click the boxes to reveal numbers until you find {TARGET}!</p>
            )}
          </div>
        </div>
      )}

      {searchType === 'binary' && (
        <div className={styles.panel}>
          <h2>Part 2: Binary Search Challenge</h2>
          <p>
            Now, find <strong>{TARGET}</strong> in this <strong>Sorted List</strong>.
            Click the middle element. Depending on if it's too high or too low, half of the list will be discarded!
          </p>

          <div className={styles.counterRow}>
            <span>Steps / Comparisons: <strong>{binarySteps}</strong></span>
          </div>

          <div className={styles.boxesRow}>
            {SORTED_LIST.map((val, idx) => {
              const isRevealed = binaryRevealed.includes(idx);
              const isDimmed = idx < binaryLow || idx > binaryHigh;
              return (
                <button
                  key={idx}
                  className={`${styles.box} ${isRevealed ? styles.boxRevealed : ''} ${isRevealed && val === TARGET ? styles.boxFound : ''} ${isDimmed ? styles.boxDimmed : ''}`}
                  onClick={() => handleBinaryClick(idx)}
                  disabled={isDimmed}
                >
                  {isRevealed ? val : '?'}
                </button>
              );
            })}
          </div>

          <div className={styles.actionRow}>
            {binaryFound ? (
              <button className={styles.btnPrimary} onClick={startComparison}>
                📈 Compare Efficiencies
              </button>
            ) : (
              <p className={styles.hint}>Click the middle item between the active boxes to divide-and-conquer!</p>
            )}
          </div>
        </div>
      )}

      {searchType === 'comparison' && (
        <div className={styles.panel}>
          <h2>Part 3: Search Efficiency Comparison</h2>
          <p>Let's look at how the number of steps compare for searching our small list of 10 items.</p>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>Linear Search Steps</h3>
              <p className={styles.statValue}>{linearSteps}</p>
            </div>
            <div className={styles.statCard}>
              <h3>Binary Search Steps</h3>
              <p className={styles.statValue}>{binarySteps}</p>
            </div>
          </div>

          <div className={styles.scaleBox}>
            <h3>How they scale with larger lists (Worst Case):</h3>
            <table className={styles.scaleTable}>
              <thead>
                <tr>
                  <th>List Size</th>
                  <th>Linear Search (O(N))</th>
                  <th>Binary Search (O(log N))</th>
                  <th>Winner</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>10 items</td>
                  <td>10 steps</td>
                  <td>4 steps</td>
                  <td className={styles.winner}>Binary Search (2.5x faster)</td>
                </tr>
                <tr>
                  <td>1,000 items</td>
                  <td>1,000 steps</td>
                  <td>10 steps</td>
                  <td className={styles.winner}>Binary Search (100x faster)</td>
                </tr>
                <tr>
                  <td>1,000,000 items</td>
                  <td>1,000,000 steps</td>
                  <td>20 steps</td>
                  <td className={styles.winner}>Binary Search (50,000x faster!)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button className={styles.btnReset} onClick={resetActivity}>
            Restart Activity 🔄
          </button>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Linear Search** checks every item in order. It is simple but slow for big datasets.
            **Binary Search** cuts a sorted search list in half with each step, locating items in log2(N) time. It requires data to be pre-sorted, but is incredibly fast as lists grow to millions of items!
          </p>
        </div>
      </footer>
    </div>
  );
}
