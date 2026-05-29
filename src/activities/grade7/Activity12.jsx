import React, { useState } from 'react';
import config from './Activity12.config.json';
import styles from './Activity12.module.css';

export default function Activity12() {
  const [sunnySplit, setSunnySplit] = useState(''); // '' | 'Humidity' | 'Wind'
  const [rainSplit, setRainSplit] = useState(''); // '' | 'Humidity' | 'Wind'
  const [testPrediction, setTestPrediction] = useState(''); // '' | 'play' | 'dont_play'
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkTree = () => {
    if (sunnySplit !== 'Humidity') {
      setFeedback('❌ Sunny outlook requires splitting on "Humidity" to cleanly separate Play vs. Don\'t Play.');
      return;
    }
    if (rainSplit !== 'Wind') {
      setFeedback('❌ Rain outlook requires splitting on "Wind" to check if strong winds prevent outdoor play.');
      return;
    }
    if (testPrediction !== 'dont_play') {
      setFeedback('❌ Incorrect test prediction. Tracing path: Outlook=Sunny ➔ Humidity=High ➔ prediction should be "Don\'t Play".');
      return;
    }

    setFeedback('🎉 Perfect! You successfully trained the decision tree splits and predicted the test day output correctly!');
    setCompleted(true);
  };

  const resetActivity = () => {
    setSunnySplit('');
    setRainSplit('');
    setTestPrediction('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Tree Builder Visualizer */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🌿 Decision Tree Builder</h2>
          <p className={styles.panelSubtitle}>Configure split decisions for Sunny and Rain branches:</p>

          <div className={styles.treeContainer}>
            {/* Root Node */}
            <div className={styles.treeNode} style={{ borderColor: '#84cc16' }}>
              <strong>Root Node: Outlook</strong>
            </div>

            <div className={styles.branchesRow}>
              {/* Branch 1: Sunny */}
              <div className={styles.branchCol}>
                <div className={styles.branchLine}>Sunny</div>
                <div className={styles.splitCard}>
                  <label>Split sunny days by:</label>
                  <select 
                    value={sunnySplit}
                    onChange={(e) => setSunnySplit(e.target.value)}
                    className={styles.selectSplit}
                    disabled={completed}
                  >
                    <option value="">-- Choose split --</option>
                    <option value="Humidity">💧 Humidity</option>
                    <option value="Wind">💨 Wind</option>
                  </select>

                  {sunnySplit === 'Humidity' && (
                    <div className={styles.leafs}>
                      <div className={styles.leafItem}>
                        <span>High ➔</span> <strong className={styles.lblNo}>Don't Play</strong>
                      </div>
                      <div className={styles.leafItem}>
                        <span>Normal ➔</span> <strong className={styles.lblYes}>Play</strong>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Branch 2: Overcast */}
              <div className={styles.branchCol}>
                <div className={styles.branchLine}>Overcast</div>
                <div className={styles.leafNodePure}>
                  <strong className={styles.lblYes}>Play</strong>
                  <span className={styles.purityBadge}>100% Pure</span>
                </div>
              </div>

              {/* Branch 3: Rain */}
              <div className={styles.branchCol}>
                <div className={styles.branchLine}>Rain</div>
                <div className={styles.splitCard}>
                  <label>Split rainy days by:</label>
                  <select 
                    value={rainSplit}
                    onChange={(e) => setRainSplit(e.target.value)}
                    className={styles.selectSplit}
                    disabled={completed}
                  >
                    <option value="">-- Choose split --</option>
                    <option value="Humidity">💧 Humidity</option>
                    <option value="Wind">💨 Wind</option>
                  </select>

                  {rainSplit === 'Wind' && (
                    <div className={styles.leafs}>
                      <div className={styles.leafItem}>
                        <span>Strong ➔</span> <strong className={styles.lblNo}>Don't Play</strong>
                      </div>
                      <div className={styles.leafItem}>
                        <span>Weak ➔</span> <strong className={styles.lblYes}>Play</strong>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Reference Table & Prediction Tester */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Reference Dataset & Test</h2>
          <p className={styles.panelSubtitle}>Use this history records to define splits and make prediction:</p>

          <div className={styles.tableScroll}>
            <table className={styles.refTable}>
              <thead>
                <tr>
                  <th>Outlook</th>
                  <th>Humidity</th>
                  <th>Wind</th>
                  <th>Play?</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Sunny</td><td>High</td><td>Weak</td><td>No</td></tr>
                <tr><td>Sunny</td><td>Normal</td><td>Weak</td><td>Yes</td></tr>
                <tr><td>Overcast</td><td>High</td><td>Weak</td><td>Yes</td></tr>
                <tr><td>Rain</td><td>Normal</td><td>Strong</td><td>No</td></tr>
                <tr><td>Rain</td><td>Normal</td><td>Weak</td><td>Yes</td></tr>
              </tbody>
            </table>
          </div>

          <div className={styles.testerCard}>
            <h3>🔮 Test Day Predictor</h3>
            <p className={styles.testAttrs}>
              Outlook: <strong>Sunny</strong> | Humidity: <strong>High</strong> | Wind: <strong>Strong</strong>
            </p>

            <label className={styles.predictLabel}>Based on your tree, what is the prediction?</label>
            <div className={styles.predictBtns}>
              <button
                onClick={() => setTestPrediction('play')}
                className={`${styles.predBtn} ${testPrediction === 'play' ? styles.predBtnActivePlay : ''}`}
                disabled={completed}
              >
                🎾 Play
              </button>
              <button
                onClick={() => setTestPrediction('dont_play')}
                className={`${styles.predBtn} ${testPrediction === 'dont_play' ? styles.predBtnActiveDont : ''}`}
                disabled={completed}
              >
                🏠 Don't Play
              </button>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkTree}>
                🔬 Verify Splits & Predict
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Tree 🔄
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
            **Decision Trees** split training records into subsets based on features that maximize classification clarity (or **information gain**).
            The tree splits nodes recursively until it reaches a **leaf node** indicating the final target classification.
            They are highly readable, mimicking human conditional flowcharts (if/else chains) directly!
          </p>
        </div>
      </footer>
    </div>
  );
}
