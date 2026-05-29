import React, { useState } from 'react';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

const MOCK_FEEDS = [
  { id: 'thumbs_up', label: 'Thumbs Up Gesture', emoji: '👍' },
  { id: 'wave', label: 'Waving Hand Gesture', emoji: '👋' },
  { id: 'neutral', label: 'Neutral Face', emoji: '😐' }
];

export default function Activity10() {
  const [currentFeed, setCurrentFeed] = useState('neutral');
  const [class1Samples, setClass1Samples] = useState([]); // List of emoji/samples
  const [class2Samples, setClass2Samples] = useState([]);
  const [trainingState, setTrainingState] = useState('idle'); // 'idle', 'training', 'trained'
  const [epochs, setEpochs] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const getFeedEmoji = () => {
    return MOCK_FEEDS.find(f => f.id === currentFeed)?.emoji || '📷';
  };

  const addSample = (classNum) => {
    const emoji = getFeedEmoji();
    if (classNum === 1) {
      setClass1Samples([...class1Samples, emoji]);
      setFeedback(`Added "${emoji}" sample to Class 1: Thumbs Up.`);
    } else {
      setClass2Samples([...class2Samples, emoji]);
      setFeedback(`Added "${emoji}" sample to Class 2: Waving Hand.`);
    }
  };

  const handleTrain = () => {
    if (class1Samples.length < 3 || class2Samples.length < 3) {
      setFeedback('⚠️ Please collect at least 3 samples for BOTH classes to train the neural network.');
      return;
    }

    setTrainingState('training');
    setFeedback('Training neural network: Processing convolution filters...');
    
    let currentEpoch = 0;
    const interval = setInterval(() => {
      currentEpoch += 10;
      setEpochs(currentEpoch);
      if (currentEpoch === 50) {
        clearInterval(interval);
        setTrainingState('trained');
        setFeedback('✅ Neural network trained successfully! Observe the live classification predictions below.');
      }
    }, 300);
  };

  // Live predictions calculations based on class balance and active feed
  const predictions = useMemo(() => {
    if (trainingState !== 'trained') return { class1: 0, class2: 0 };
    
    // Simple heuristic: count how many samples match the current feed in each class
    const c1Matches = class1Samples.filter(s => s === getFeedEmoji()).length;
    const c2Matches = class2Samples.filter(s => s === getFeedEmoji()).length;

    if (c1Matches === 0 && c2Matches === 0) {
      // Split evenly
      return { class1: 50, class2: 50 };
    }

    const total = c1Matches + c2Matches;
    const c1Pct = Math.round((c1Matches / total) * 100);
    const c2Pct = 100 - c1Pct;

    return { class1: c1Pct, class2: c2Pct };
  }, [currentFeed, class1Samples, class2Samples, trainingState]);

  const verifySuccess = () => {
    if (trainingState === 'trained') {
      setCompleted(true);
    }
  };

  const resetActivity = () => {
    setCurrentFeed('neutral');
    setClass1Samples([]);
    setClass2Samples([]);
    setTrainingState('idle');
    setEpochs(0);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🤖 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Virtual Webcam Controller */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📷 Virtual Webcam Feed</h2>
          <p className={styles.panelSubtitle}>Simulate what the camera sees by choosing a posture/gesture.</p>
          
          <div className={styles.webcamFrame}>
            <span className={styles.webcamEmoji}>{getFeedEmoji()}</span>
            <div className={styles.webcamIndicator}>🟢 VIRTUAL CAMERA ACTIVE</div>
          </div>

          <div className={styles.feedSelector}>
            <label>Change Webcam Gesture:</label>
            <div className={styles.btnGroup}>
              {MOCK_FEEDS.map(f => (
                <button
                  key={f.id}
                  className={`${styles.feedBtn} ${currentFeed === f.id ? styles.feedBtnActive : ''}`}
                  onClick={() => setCurrentFeed(f.id)}
                >
                  {f.emoji} {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Class Definitions */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📦 Training Classes</h2>
          <p className={styles.panelSubtitle}>Add camera frames to teach the AI what each gesture looks like.</p>

          <div className={styles.classesList}>
            {/* Class 1 */}
            <div className={styles.classCard}>
              <div className={styles.classHeader}>
                <h3>Class 1: Thumbs Up</h3>
                <button className={styles.btnAddSample} onClick={() => addSample(1)}>
                  📸 Add Sample
                </button>
              </div>
              <div className={styles.samplesGrid}>
                {class1Samples.length === 0 ? (
                  <span className={styles.emptySamples}>No samples added</span>
                ) : (
                  class1Samples.map((s, idx) => (
                    <span key={idx} className={styles.sampleThumb}>{s}</span>
                  ))
                )}
              </div>
            </div>

            {/* Class 2 */}
            <div className={styles.classCard}>
              <div className={styles.classHeader}>
                <h3>Class 2: Waving Hand</h3>
                <button className={styles.btnAddSample} onClick={() => addSample(2)}>
                  📸 Add Sample
                </button>
              </div>
              <div className={styles.samplesGrid}>
                {class2Samples.length === 0 ? (
                  <span className={styles.emptySamples}>No samples added</span>
                ) : (
                  class2Samples.map((s, idx) => (
                    <span key={idx} className={styles.sampleThumb}>{s}</span>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            {trainingState === 'idle' && (
              <button className={styles.btnTrain} onClick={handleTrain}>
                🚀 Train Neural Network
              </button>
            )}

            {trainingState === 'training' && (
              <div className={styles.trainingProgress}>
                <div className={styles.bar} style={{ width: `${(epochs / 50) * 100}%` }} />
                <span className={styles.progressText}>Epoch: {epochs}/50 (Loss decreasing...)</span>
              </div>
            )}

            {trainingState === 'trained' && (
              <span className={styles.badgeTrained}>✅ Model Trained & Online</span>
            )}

            <button className={styles.btnReset} onClick={resetActivity}>
              Reset 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        {/* Right Side: Prediction Output Panel */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📊 Model Predictions</h2>
          <p className={styles.panelSubtitle}>See the network classify the webcam feed in real time.</p>

          {trainingState !== 'trained' ? (
            <div className={styles.emptyOutput}>
              <p>📭 Train the network to start live gesture classification.</p>
            </div>
          ) : (
            <div className={styles.predictionsBox}>
              <div className={styles.liveFeedView}>
                <span>Active Input:</span>
                <strong>{getFeedEmoji()}</strong>
              </div>

              <div className={styles.predBars}>
                <div className={styles.predRow}>
                  <div className={styles.predHeader}>
                    <span>Class 1: Thumbs Up</span>
                    <span>{predictions.class1}%</span>
                  </div>
                  <div className={styles.barWrapper}>
                    <div className={styles.barFill} style={{ width: `${predictions.class1}%`, background: '#3b82f6' }} />
                  </div>
                </div>

                <div className={styles.predRow}>
                  <div className={styles.predHeader}>
                    <span>Class 2: Waving Hand</span>
                    <span>{predictions.class2}%</span>
                  </div>
                  <div className={styles.barWrapper}>
                    <div className={styles.barFill} style={{ width: `${predictions.class2}%`, background: '#ec4899' }} />
                  </div>
                </div>
              </div>

              <button className={styles.btnVerify} onClick={verifySuccess}>
                🏁 Complete Activity
              </button>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🧠📷✨</div>
            <h2>Neural Network Builder!</h2>
            <p>You trained a simulated neural network classification model using a custom training set of virtual gestures.</p>
            <button className={styles.btnResetGame} onClick={resetActivity}>
              Try Again 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Google's **Teachable Machine** is a web-based tool that makes creating machine learning models fast, easy, and accessible to everyone.
            By gathering multiple frames of specific gestures, a **neural network** extracts visual features and creates a custom classifier that outputs confidence probability percentages.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Simple inline useMemo polyfill
function useMemo(factory, deps) {
  return React.useMemo(factory, deps);
}
