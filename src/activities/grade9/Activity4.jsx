import React, { useState } from 'react';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

export default function Activity4() {
  const [ambientLux, setAmbientLux] = useState(800); // starts bright sunny noon
  const [operator, setOperator] = useState('<'); // < or >
  const [thresholdLux, setThresholdLux] = useState(300);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Evaluate state of bulb
  const evaluateCondition = () => {
    if (operator === '<') {
      return ambientLux < thresholdLux;
    } else {
      return ambientLux > thresholdLux;
    }
  };

  const bulbOn = evaluateCondition();

  const handleVerify = () => {
    if (operator === '<' && thresholdLux >= 200 && thresholdLux <= 450) {
      if (ambientLux < thresholdLux) {
        setFeedback(`🎉 Target configuration locked! Your conditional rule: 'if (ambientLux < ${thresholdLux})' works perfectly. The smart bulb is actively glowing at ${ambientLux} Lux (Dusk/Night). You successfully built an automated sensor loop!`);
        setCompleted(true);
      } else {
        setFeedback(`❌ Logic is correct, but sunlight is too bright right now! Slide the Outdoor Ambient Light down below ${thresholdLux} Lux to test the dusk trigger.`);
      }
    } else {
      setFeedback('❌ Incorrect configuration. We want the lights to turn ON when it is dark (i.e. when ambient light is LESS THAN a dusk value like 300 Lux). Adjust your operator and threshold range!');
    }
  };

  const resetActivity = () => {
    setAmbientLux(800);
    setOperator('<');
    setThresholdLux(300);
    setFeedback('');
    setCompleted(false);
  };

  // Get background color gradient based on ambient lux
  const getOutdoorBackground = () => {
    const ratio = ambientLux / 1000;
    // Blend from deep indigo (#0a0f1d) to warm amber sky (#fef08a)
    return `linear-gradient(to bottom, rgba(254, 240, 138, ${ratio}), rgba(10, 15, 29, ${1 - ratio}))`;
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🌡️ Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Environment Visualizer */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🏡 Home IoT Visualizer</h2>
          <p className={styles.panelSubtitle}>Slide the sunlight to test how the smart bulb switches:</p>

          <div className={styles.splitViewport}>
            {/* Outdoor sunlight */}
            <div className={styles.outdoorBox} style={{ background: getOutdoorBackground() }}>
              <div className={styles.outdoorLabel}>OUTDOOR SUNLIGHT</div>
              <div className={styles.luxBadge}>{ambientLux} Lux</div>
              <div className={styles.sunIcon} style={{ transform: `translateY(${(1000 - ambientLux) / 5}px)` }}>
                {ambientLux > 400 ? '☀️' : '🌙'}
              </div>
            </div>

            {/* Indoor Room */}
            <div className={`${styles.indoorBox} ${bulbOn ? styles.indoorGlow : ''}`}>
              <div className={styles.indoorLabel}>INDOOR ROOM</div>
              <div className={styles.bulbContainer}>
                <div className={`${styles.bulb} ${bulbOn ? styles.bulbOn : styles.bulbOff}`}>
                  💡
                </div>
                <div className={styles.bulbStatus}>
                  Bulb State: <strong>{bulbOn ? 'ON (Glowing)' : 'OFF (Dark)'}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sliderBox}>
            <div className={styles.sliderHeader}>
              <span>Outdoor Sunlight Intensity:</span>
              <span><strong>{ambientLux} Lux</strong></span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={ambientLux}
              onChange={(e) => setAmbientLux(parseInt(e.target.value))}
              className={styles.slider}
              disabled={completed}
            />
            <div className={styles.sliderLabels}>
              <span>Midnight (0 Lux)</span>
              <span>Dusk (300 Lux)</span>
              <span>Noon (1000 Lux)</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Code rule builder */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Trigger Logic Builder</h2>
          <p className={styles.panelSubtitle}>Configure the code block that evaluates sensor data:</p>

          <div className={styles.codeBlock}>
            <div className={styles.codeLine}>
              <span className={styles.keyword}>if</span> (
              <span className={styles.variable}>outdoorLightLux</span>
              <select
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                className={styles.opSelect}
                disabled={completed}
              >
                <option value="<">&lt; (Less Than)</option>
                <option value=">">&gt; (Greater Than)</option>
              </select>
              <input
                type="number"
                min="100"
                max="800"
                value={thresholdLux}
                onChange={(e) => setThresholdLux(parseInt(e.target.value) || 0)}
                className={styles.numInput}
                disabled={completed}
              />
              ) &#123;
            </div>
            <div className={styles.codeLineIndent}>
              <span className={styles.actionCode}>smartBulbState</span> = <span className={styles.valueCode}>"ON"</span>;
            </div>
            <div className={styles.codeLine}>
              &#125; <span className={styles.keyword}>else</span> &#123;
            </div>
            <div className={styles.codeLineIndent}>
              <span className={styles.actionCode}>smartBulbState</span> = <span className={styles.valueCode}>"OFF"</span>;
            </div>
            <div className={styles.codeLine}>&#125;</div>
          </div>

          <div className={styles.evaluationState}>
            <span>Logical Evaluation:</span>
            <code className={styles.evalCode}>
              {ambientLux} {operator} {thresholdLux} &rarr;{' '}
              <strong style={{ color: bulbOn ? '#10b981' : '#f59e0b' }}>
                {bulbOn ? 'TRUE (Turn On)' : 'FALSE (Turn Off)'}
              </strong>
            </code>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Upload Smart Trigger Logic
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Controller 🔄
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
            **Conditional Threshold statements** allow programs to make decisions based on sensory measurements.
            By comparing incoming numbers to reference boundaries (like Dusk lux thresholds), the microcontrollers actuate physical switches in home and industrial automation systems.
          </p>
        </div>
      </footer>
    </div>
  );
}
