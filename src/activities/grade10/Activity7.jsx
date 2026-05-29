import React, { useState } from 'react';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

export default function Activity7() {
  const [ans1, setAns1] = useState('');
  const [ans2, setAns2] = useState('');
  const [ans3, setAns3] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (ans1 === 'ai' && ans2 === 'real' && ans3 === 'ai') {
      setFeedback('🎉 Discriminator verified! You successfully spotted synthetic artifacts. GAN generators construct patterns trying to fool you, while the discriminator analyzes local anomalies to distinguish artificial creations from real physical telemetry!');
      setCompleted(true);
    } else {
      setFeedback('❌ Classification mismatch. Examine the anomalies: floating elements/ears without symmetry are typical generator mistakes; clear physical optical reflections represent real physical cameras.');
    }
  };

  const resetActivity = () => {
    setAns1('');
    setAns2('');
    setAns3('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎨 Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Media cards sorting */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📸 Media Inspection Cards</h2>
          <p className={styles.panelSubtitle}>Act as the GAN Discriminator and classify each card:</p>

          <div className={styles.cardsGrid}>
            <div className={styles.mediaCard}>
              <div className={styles.cardHeader}>
                <span>Card 1: Face Portrait</span>
              </div>
              <p className={styles.cardDesc}>
                "A detailed headshot photo. The background contains slightly warped, floating bricks, and the left ear lacks a clear lobe structure."
              </p>
              <select value={ans1} onChange={(e) => setAns1(e.target.value)} disabled={completed} className={styles.selectClass}>
                <option value="">-- Label Source --</option>
                <option value="real">Real Sensor Photo</option>
                <option value="ai">AI Generated (Synthetic)</option>
              </select>
            </div>

            <div className={styles.mediaCard}>
              <div className={styles.cardHeader}>
                <span>Card 2: Street Corner</span>
              </div>
              <p className={styles.cardDesc}>
                "A wide camera angle of a city street during the day. All text on road signs is perfectly legible and reflections on car windows are sharp."
              </p>
              <select value={ans2} onChange={(e) => setAns2(e.target.value)} disabled={completed} className={styles.selectClass}>
                <option value="">-- Label Source --</option>
                <option value="real">Real Sensor Photo</option>
                <option value="ai">AI Generated (Synthetic)</option>
              </select>
            </div>

            <div className={styles.mediaCard}>
              <div className={styles.cardHeader}>
                <span>Card 3: Unstructured Art</span>
              </div>
              <p className={styles.cardDesc}>
                "A canvas filled with randomized noise vectors and color streaks. There are no recognizable structures like trees or horizons."
              </p>
              <select value={ans3} onChange={(e) => setAns3(e.target.value)} disabled={completed} className={styles.selectClass}>
                <option value="">-- Label Source --</option>
                <option value="real">Real Sensor Photo</option>
                <option value="ai">AI Generated (Synthetic)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Panel: GAN mechanics description */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 GAN Adversarial Loop</h2>
          <p className={styles.panelSubtitle}>How Generators and Discriminators interact:</p>

          <div className={styles.ganGraphic}>
            <div className={styles.ganNode}>
              <span>🤖 Generator</span>
              <p>Creates fake images from noise vectors</p>
            </div>
            <div className={styles.flowArrow}>⇅ (Adversarial Feedback)</div>
            <div className={styles.ganNode}>
              <span>🧐 Discriminator</span>
              <p>Learns to spot synthetic anomalies</p>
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
                🔬 Verify Discriminator Decisions
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Decisions 🔄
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
            **Generative Adversarial Networks (GANs)** use two competing models.
            The **Generator** fabricates fake data to bypass audits, while the **Discriminator** tries to detect synthetic outputs.
            Over training epochs, both models push each other to create hyper-realistic media.
          </p>
        </div>
      </footer>
    </div>
  );
}
