import React, { useState } from 'react';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

export default function Activity14() {
  const [agentVal, setAgentVal] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [actionVal, setActionVal] = useState('');
  const [rewardVal, setRewardVal] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleVerify = () => {
    if (
      agentVal === 'software' &&
      stateVal === 'temp' &&
      actionVal === 'furnace' &&
      rewardVal === 'comfort'
    ) {
      setFeedback('🎉 RL MDP structure verified! Thermostat software (Agent) reads room temperature levels (State), adjusts furnace outputs (Action), and evaluates comfort vs power efficiency metrics (Reward) to learn optimal home heating protocols!');
      setCompleted(true);
    } else {
      setFeedback('❌ Configuration mapping error. Check definitions: the Agent is the coder decision maker; State represents environment parameters; Actions are active operations, and Reward is target optimization scores.');
    }
  };

  const resetActivity = () => {
    setAgentVal('');
    setStateVal('');
    setActionVal('');
    setRewardVal('');
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🕹️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Matching configuration */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 MDP Parameter Settings</h2>
          <p className={styles.panelSubtitle}>Configure the functional blocks for a Smart Heating System:</p>

          <div className={styles.matchingList}>
            <div className={styles.matchingRow}>
              <span>1. Agent (Decision Program)</span>
              <select value={agentVal} onChange={(e) => setAgentVal(e.target.value)} disabled={completed} className={styles.selectBlock}>
                <option value="">-- Choose Role --</option>
                <option value="temp">Room Temperature level</option>
                <option value="furnace">Adjusting furnace power</option>
                <option value="software">Thermostat control software</option>
                <option value="comfort">Comfort & Efficiency score</option>
              </select>
            </div>

            <div className={styles.matchingRow}>
              <span>2. State (Env Condition)</span>
              <select value={stateVal} onChange={(e) => setStateVal(e.target.value)} disabled={completed} className={styles.selectBlock}>
                <option value="">-- Choose Role --</option>
                <option value="temp">Room Temperature level</option>
                <option value="furnace">Adjusting furnace power</option>
                <option value="software">Thermostat control software</option>
                <option value="comfort">Comfort & Efficiency score</option>
              </select>
            </div>

            <div className={styles.matchingRow}>
              <span>3. Action (Influence Step)</span>
              <select value={actionVal} onChange={(e) => setActionVal(e.target.value)} disabled={completed} className={styles.selectBlock}>
                <option value="">-- Choose Role --</option>
                <option value="temp">Room Temperature level</option>
                <option value="furnace">Adjusting furnace power</option>
                <option value="software">Thermostat control software</option>
                <option value="comfort">Comfort & Efficiency score</option>
              </select>
            </div>

            <div className={styles.matchingRow}>
              <span>4. Reward (Optimization Score)</span>
              <select value={rewardVal} onChange={(e) => setRewardVal(e.target.value)} disabled={completed} className={styles.selectBlock}>
                <option value="">-- Choose Role --</option>
                <option value="temp">Room Temperature level</option>
                <option value="furnace">Adjusting furnace power</option>
                <option value="software">Thermostat control software</option>
                <option value="comfort">Comfort & Efficiency score</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Panel: Feedback diagram */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📡 Reinforcement Learning Loop</h2>
          <p className={styles.panelSubtitle}>How information circles between models and systems:</p>

          <div className={styles.loopBox}>
            <div className={styles.loopNode}>🤖 Agent</div>
            <div className={styles.arrowVertical}>Sends Action ↓</div>
            <div className={styles.loopNode} style={{ background: '#3b82f6' }}>🌍 Environment</div>
            <div className={styles.arrowVertical}>Returns State & Reward ↑</div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={handleVerify}>
                🔬 Verify RL System
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Loop Settings 🔄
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
            **Reinforcement Learning (RL)** is built on MDP frameworks.
            Unlike supervised learning (matching labels), agents learn by interacting with environments: taking actions, receiving reward score feedback, and updating policies to optimize long-term targets.
          </p>
        </div>
      </footer>
    </div>
  );
}
