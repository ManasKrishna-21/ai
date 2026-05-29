import React, { useState } from 'react';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

export default function Activity10() {
  const [device, setDevice] = useState('');
  const [location, setLocation] = useState('');
  const [targetVal, setTargetVal] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (device === 'heater' && location === 'bedroom' && targetVal === '25') {
      setFeedback('🎉 Entity extraction successful! Your parser parsed Device="heater", Location="bedroom", and Value="25" correctly. The system can now package this structured payload and transmit the parameters to the target microcontroller!');
      setCompleted(true);
    } else {
      setFeedback('❌ Extraction parameters mismatched. Review the user sentence: "Turn on the heater in the bedroom to 25 degrees" and select the exact words for Device, Location, and Value!');
    }
  };

  const resetActivity = () => {
    setDevice('');
    setLocation('');
    setTargetVal('');
    setFeedback('');
    setCompleted(false);
  };

  // Generate live JSON representation
  const getJsonPayload = () => {
    return JSON.stringify({
      intent: 'SetClimateState',
      entities: {
        device: device || null,
        location: location || null,
        value: targetVal ? parseInt(targetVal) : null
      }
    }, null, 2);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🔍 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Slot Configurer */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>✍️ Entity Slot Classifier</h2>
          <p className={styles.panelSubtitle}>Extract values from this parsed user sentence:</p>

          <div className={styles.sentenceCard}>
            <p className={styles.userSentence}>
              "Turn on the <span className={styles.wordHeater}>heater</span> in the <span className={styles.wordBedroom}>bedroom</span> to <span className={styles.word25}>25</span> degrees."
            </p>
          </div>

          <div className={styles.slotsForm}>
            <div className={styles.slotRow}>
              <span className={styles.slotLabel}>🏷️ Device / Item:</span>
              <select value={device} onChange={(e) => setDevice(e.target.value)} disabled={completed} className={styles.slotSelect}>
                <option value="">-- Select Device --</option>
                <option value="degrees">degrees</option>
                <option value="heater">heater</option>
                <option value="bedroom">bedroom</option>
              </select>
            </div>

            <div className={styles.slotRow}>
              <span className={styles.slotLabel}>📍 Location / Room:</span>
              <select value={location} onChange={(e) => setLocation(e.target.value)} disabled={completed} className={styles.slotSelect}>
                <option value="">-- Select Location --</option>
                <option value="heater">heater</option>
                <option value="bedroom">bedroom</option>
                <option value="on">on</option>
              </select>
            </div>

            <div className={styles.slotRow}>
              <span className={styles.slotLabel}>🔢 Target value:</span>
              <select value={targetVal} onChange={(e) => setTargetVal(e.target.value)} disabled={completed} className={styles.slotSelect}>
                <option value="">-- Select Value --</option>
                <option value="25">25</option>
                <option value="turn">turn</option>
                <option value="degrees">degrees</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Panel: JSON output payload */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Parsed JSON Entity Frame</h2>
          <p className={styles.panelSubtitle}>Live structured payload mapping sent to API controllers:</p>

          <div className={styles.jsonBox}>
            <pre className={styles.jsonPre}>
              <code>{getJsonPayload()}</code>
            </pre>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify Entity Extract
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Slots 🔄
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
            **Entity Extraction** (or Slot Filling) extracts key parameter details from a raw string.
            While intent tells the system *what* general command category to run, entities specify the *nouns and variables* (which room, which device, what temperature) needed to execute the request successfully.
          </p>
        </div>
      </footer>
    </div>
  );
}
