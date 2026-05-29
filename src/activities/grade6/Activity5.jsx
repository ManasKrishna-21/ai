import React, { useState } from 'react';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const SORTED_LIST = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91, 110, 125, 142, 168, 199];
const TARGET = 125;

export default function Activity5() {
  const [searchMode, setSearchMode] = useState(null); // 'linear' or 'binary'
  const [linearIdx, setLinearIdx] = useState(-1);
  const [linearSteps, setLinearSteps] = useState(0);

  const [binLow, setBinLow] = useState(0);
  const [binHigh, setBinHigh] = useState(SORTED_LIST.length - 1);
  const [binMid, setBinMid] = useState(-1);
  const [binarySteps, setBinarySteps] = useState(0);

  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const startLinear = () => {
    setSearchMode('linear');
    setLinearIdx(0);
    setLinearSteps(1);
    setFeedback('Linear Search started at index 0.');
  };

  const stepLinear = () => {
    if (linearIdx === -1 || completed) return;
    const nextIdx = linearIdx + 1;
    if (nextIdx >= SORTED_LIST.length) {
      setFeedback('Not found in list!');
      return;
    }

    setLinearIdx(nextIdx);
    setLinearSteps(prev => prev + 1);

    if (SORTED_LIST[nextIdx] === TARGET) {
      setFeedback(`🎉 Target found at index ${nextIdx} in ${linearSteps + 1} comparisons!`);
      setCompleted(true);
    } else {
      setFeedback(`Comparing index ${nextIdx}: ${SORTED_LIST[nextIdx]} is not ${TARGET}.`);
    }
  };

  const startBinary = () => {
    setSearchMode('binary');
    const mid = Math.floor((0 + SORTED_LIST.length - 1) / 2);
    setBinLow(0);
    setBinHigh(SORTED_LIST.length - 1);
    setBinMid(mid);
    setBinarySteps(1);
    setFeedback(`Binary Search started at middle index ${mid}: ${SORTED_LIST[mid]}.`);
  };

  const stepBinary = () => {
    if (binMid === -1 || completed) return;

    const val = SORTED_LIST[binMid];
    if (val === TARGET) {
      setFeedback(`🎉 Target found at index ${binMid} in ${binarySteps} comparisons!`);
      setCompleted(true);
      return;
    }

    let nextLow = binLow;
    let nextHigh = binHigh;

    if (TARGET > val) {
      nextLow = binMid + 1;
      setFeedback(`Since ${TARGET} is greater than ${val}, discard left half (indices ${binLow} to ${binMid}).`);
    } else {
      nextHigh = binMid - 1;
      setFeedback(`Since ${TARGET} is less than ${val}, discard right half (indices ${binMid} to ${binHigh}).`);
    }

    if (nextLow > nextHigh) {
      setFeedback('Target not found in list!');
      return;
    }

    const nextMid = Math.floor((nextLow + nextHigh) / 2);
    setBinLow(nextLow);
    setBinHigh(nextHigh);
    setBinMid(nextMid);
    setBinarySteps(prev => prev + 1);
  };

  const resetActivity = () => {
    setSearchMode(null);
    setLinearIdx(-1);
    setLinearSteps(0);
    setBinLow(0);
    setBinHigh(SORTED_LIST.length - 1);
    setBinMid(-1);
    setBinarySteps(0);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🏃‍♂️ Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.panel}>
        <h2>Target Value to Find: <span className={styles.targetVal}>{TARGET}</span></h2>
        <p>Compare how many steps Linear Search takes versus Binary Search on this pre-sorted array.</p>

        {/* Visual Array Grid */}
        <div className={styles.arrayGrid}>
          {SORTED_LIST.map((val, idx) => {
            let itemStyle = styles.arrayItem;

            if (searchMode === 'linear') {
              if (idx === linearIdx) {
                itemStyle = `${styles.arrayItem} ${styles.activeItem}`;
              } else if (idx < linearIdx) {
                itemStyle = `${styles.arrayItem} ${styles.checkedItem}`;
              }
            } else if (searchMode === 'binary') {
              if (idx === binMid) {
                itemStyle = `${styles.arrayItem} ${styles.activeItem}`;
              } else if (idx < binLow || idx > binHigh) {
                itemStyle = `${styles.arrayItem} ${styles.discardedItem}`;
              }
            }

            return (
              <div key={idx} className={itemStyle}>
                <span className={styles.idxLabel}>[{idx}]</span>
                <span className={styles.itemVal}>{val}</span>
              </div>
            );
          })}
        </div>

        {/* Mode controls */}
        {!searchMode ? (
          <div className={styles.modeSelection}>
            <button className={styles.btnLinear} onClick={startLinear}>
              🔍 Run Linear Search
            </button>
            <button className={styles.btnBinary} onClick={startBinary}>
              ⚡ Run Binary Search
            </button>
          </div>
        ) : (
          <div className={styles.controlsRow}>
            {searchMode === 'linear' && (
              <button className={styles.btnPrimary} onClick={stepLinear} disabled={completed}>
                Step Linear Search ➡️ (Steps: {linearSteps})
              </button>
            )}
            {searchMode === 'binary' && (
              <button className={styles.btnPrimary} onClick={stepBinary} disabled={completed}>
                Step Binary Search ➡️ (Steps: {binarySteps})
              </button>
            )}
            <button className={styles.btnReset} onClick={resetActivity}>
              Choose Another Algorithm 🔄
            </button>
          </div>
        )}

        {feedback && (
          <div className={styles.feedbackCard}>
            <p>{feedback}</p>
          </div>
        )}
      </div>

      {completed && (
        <div className={styles.panel}>
          <div className={styles.statsCard}>
            <h3>🏁 Race Summary</h3>
            <div className={styles.statsGrid}>
              <div className={styles.statBox}>
                <h4>Linear Search</h4>
                <p>Checks elements sequentially one-by-one.</p>
                <strong>12 steps</strong>
              </div>
              <div className={styles.statBox}>
                <h4>Binary Search</h4>
                <p>Divides search space in half (divide & conquer).</p>
                <strong className={styles.fastText}>2 steps ⚡</strong>
              </div>
            </div>
            <p className={styles.statsSummary}>
              Binary search operates at **O(log N)** time complexity, enabling it to search billions of records in just a few dozen comparisons!
            </p>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            An algorithm's efficiency is described using **Big O notation**.
            **Linear Search** checks every item, taking up to `N` operations (**O(N)** complexity).
            **Binary Search** cuts the list in half each step, taking up to `log2(N)` operations (**O(log N)** complexity).
            However, Binary Search **requires the list to be sorted** beforehand!
          </p>
        </div>
      </footer>
    </div>
  );
}
