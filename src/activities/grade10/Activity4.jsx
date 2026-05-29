import React, { useState } from 'react';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

export default function Activity4() {
  const [level1, setLevel1] = useState('');
  const [level2, setLevel2] = useState('');
  const [level3, setLevel3] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (level1 === 'edges' && level2 === 'features' && level3 === 'identity') {
      setFeedback('🎉 Hierarchy verified successfully! Shallow layers detect local contrasts and basic edges, intermediate hidden layers merge edges to construct complex components (eyes, noses), and final output nodes identify high-level classes!');
      setCompleted(true);
    } else {
      setFeedback('❌ Feature layer hierarchy mismatch. Think: What is the simplest building block of a face (edges)? What sits in the middle (parts)? What is the final target (identity)?');
    }
  };

  const resetActivity = () => {
    setLevel1('');
    setLevel2('');
    setLevel3('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🕸️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Layers setup */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📡 Feature Hierarchy Architect</h2>
          <p className={styles.panelSubtitle}>Match each layer index depth to its processed visual detail:</p>

          <div className={styles.hierarchyList}>
            <div className={styles.hierarchyRow}>
              <div className={styles.layerInfo}>
                <span className={styles.layerNum}>Layer 1 (Shallow)</span>
                <p>Processes raw input telemetry arrays.</p>
              </div>
              <select value={level1} onChange={(e) => setLevel1(e.target.value)} disabled={completed} className={styles.layerSelect}>
                <option value="">-- Choose Feature Type --</option>
                <option value="identity">Identity Classifier (Person Face)</option>
                <option value="edges">Local Edges & Contrast Lines</option>
                <option value="features">Facial Parts (Eyes, Nose, Mouth)</option>
              </select>
            </div>

            <div className={styles.hierarchyRow}>
              <div className={styles.layerInfo}>
                <span className={styles.layerNum}>Layer 2 (Middle)</span>
                <p>Aggregates simple lines into structural blocks.</p>
              </div>
              <select value={level2} onChange={(e) => setLevel2(e.target.value)} disabled={completed} className={styles.layerSelect}>
                <option value="">-- Choose Feature Type --</option>
                <option value="identity">Identity Classifier (Person Face)</option>
                <option value="edges">Local Edges & Contrast Lines</option>
                <option value="features">Facial Parts (Eyes, Nose, Mouth)</option>
              </select>
            </div>

            <div className={styles.hierarchyRow}>
              <div className={styles.layerInfo}>
                <span className={styles.layerNum}>Layer 3 (Output)</span>
                <p>Final prediction decision classification node.</p>
              </div>
              <select value={level3} onChange={(e) => setLevel3(e.target.value)} disabled={completed} className={styles.layerSelect}>
                <option value="">-- Choose Feature Type --</option>
                <option value="identity">Identity Classifier (Person Face)</option>
                <option value="edges">Local Edges & Contrast Lines</option>
                <option value="features">Facial Parts (Eyes, Nose, Mouth)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Panel: Visualization card */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 CNN Spatial Abstraction</h2>
          <p className={styles.panelSubtitle}>How Deep CNNs see the physical world:</p>

          <div className={styles.visualizationCard}>
            <div className={styles.abstractLevel}>
              <span className={styles.lvlBadge}>Shallow</span>
              <code>[ | \ / — ]</code>
            </div>
            <div className={styles.abstractLevel}>
              <span className={styles.lvlBadge}>Middle</span>
              <code>[ 👁️ , 👃 , 👄 ]</code>
            </div>
            <div className={styles.abstractLevel}>
              <span className={styles.lvlBadge}>Output</span>
              <code>[ 👱 Person Face ]</code>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Feature Levels
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Hierarchy 🔄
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
            **Feature Hierarchies** are the core mechanism of deep learning networks.
            Unlike shallow programs that need manual feature engineering, deep models automatically build up complexity layer-by-layer, learning simple pixel boundaries near the inputs and complex features at depth.
          </p>
        </div>
      </footer>
    </div>
  );
}
