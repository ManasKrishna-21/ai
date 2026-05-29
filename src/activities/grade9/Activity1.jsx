import React, { useState } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

const COMPONENTS = [
  { id: 'temp', name: '🌡️ Temperature Sensor', correct: 'sensor' },
  { id: 'light', name: '☀️ Light Sensor', correct: 'sensor' },
  { id: 'motion', name: '🏃 PIR Motion Detector', correct: 'sensor' },
  { id: 'bulb', name: '💡 Smart Light Bulb', correct: 'actuator' },
  { id: 'heater', name: '🔥 Space Heater Switch', correct: 'actuator' },
  { id: 'siren', name: '🚨 Alarm Siren', correct: 'actuator' }
];

export default function Activity1() {
  const [selections, setSelections] = useState({
    temp: '',
    light: '',
    motion: '',
    bulb: '',
    heater: '',
    siren: ''
  });
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const setCategory = (id, cat) => {
    if (completed) return;
    setSelections(prev => ({ ...prev, [id]: cat }));
  };

  const checkSorting = () => {
    let allOk = true;
    for (const item of COMPONENTS) {
      if (selections[item.id] !== item.correct) {
        allOk = false;
      }
    }

    if (allOk) {
      setFeedback('🎉 Outstanding classification! Input Sensors measure environmental changes (temperature, light, movement) and send reports to controllers. Output Actuators take action (turning on lights, activating alarms) based on those inputs!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some components are misplaced. Remember: Sensors measure the environment; Actuators perform physical actions.');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setSelections({
      temp: '',
      light: '',
      motion: '',
      bulb: '',
      heater: '',
      siren: ''
    });
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🌡️ Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Component Lists */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔌 Home IoT Components</h2>
          <p className={styles.panelSubtitle}>Categorize each device into its functional column:</p>

          <div className={styles.componentsList}>
            {COMPONENTS.map(item => (
              <div key={item.id} className={styles.componentCard}>
                <span className={styles.itemName}>{item.name}</span>
                <div className={styles.sortButtons}>
                  <button
                    onClick={() => setCategory(item.id, 'sensor')}
                    className={`${styles.sortBtn} ${selections[item.id] === 'sensor' ? styles.btnActiveSensor : ''}`}
                    disabled={completed}
                  >
                    📥 Sensor
                  </button>
                  <button
                    onClick={() => setCategory(item.id, 'actuator')}
                    className={`${styles.sortBtn} ${selections[item.id] === 'actuator' ? styles.btnActiveActuator : ''}`}
                    disabled={completed}
                  >
                    📤 Actuator
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Classify Visualizer */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 System Architecture Map</h2>
          <p className={styles.panelSubtitle}>Visual representation of your smart network layout:</p>

          <div className={styles.columnsLayout}>
            {/* Sensors Column */}
            <div className={styles.columnBox}>
              <h3 className={styles.colHeaderSensor}>📥 Input Sensors (Measures)</h3>
              <div className={styles.columnItems}>
                {COMPONENTS.filter(item => selections[item.id] === 'sensor').map(item => (
                  <div key={item.id} className={styles.placedItemSensor}>
                    {item.name}
                  </div>
                ))}
                {COMPONENTS.filter(item => selections[item.id] === 'sensor').length === 0 && (
                  <span className={styles.emptyText}>Empty (No sensors assigned)</span>
                )}
              </div>
            </div>

            {/* Actuators Column */}
            <div className={styles.columnBox}>
              <h3 className={styles.colHeaderActuator}>📤 Output Actuators (Actions)</h3>
              <div className={styles.columnItems}>
                {COMPONENTS.filter(item => selections[item.id] === 'actuator').map(item => (
                  <div key={item.id} className={styles.placedItemActuator}>
                    {item.name}
                  </div>
                ))}
                {COMPONENTS.filter(item => selections[item.id] === 'actuator').length === 0 && (
                  <span className={styles.emptyText}>Empty (No actuators assigned)</span>
                )}
              </div>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={checkSorting}>
                🔬 Verify Smart Layout
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Sorting 🔄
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
            IoT (Internet of Things) devices are split into **Sensors** (transducers that convert physical quantities like light, heat, or speed into electrical signals/data inputs) and **Actuators** (valves, motors, switches that receive commands and change physical properties of the room).
            A central gateway script routes inputs to outputs based on programmatic logic.
          </p>
        </div>
      </footer>
    </div>
  );
}
