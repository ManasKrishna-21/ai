import React, { useState, useEffect } from 'react';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

export default function Activity15() {
  const [agentPos, setAgentPos] = useState({ r: 0, c: 0 });
  const [episodes, setEpisodes] = useState(0);
  const [isTraining, setIsTraining] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  // Simple simulated Q-table values for display: { cell_index: { direction: Q-value } }
  // Grid layout:
  // (0,0) (0,1) (0,2)
  // (1,0) (1,1)[PIT] (1,2)
  // (2,0) (2,1) (2,2)[GOAL]
  const [qTable, setQTable] = useState({
    '0,0': { R: 0.0, D: 0.0 },
    '0,1': { L: 0.0, R: 0.0, D: 0.0 },
    '0,2': { L: 0.0, D: 0.0 },
    '1,0': { U: 0.0, D: 0.0, R: 0.0 },
    '1,2': { U: 0.0, D: 0.0, L: 0.0 },
    '2,0': { U: 0.0, R: 0.0 },
    '2,1': { L: 0.0, R: 0.0, U: 0.0 }
  });

  // Training simulation logic
  useEffect(() => {
    let timer;
    if (isTraining && episodes < 100) {
      timer = setTimeout(() => {
        const nextEpisode = episodes + 5;
        setEpisodes(nextEpisode);

        // Update Q-table values incrementally to simulate model learning
        const learnRatio = nextEpisode / 100;
        setQTable({
          '0,0': { R: parseFloat((8.5 * learnRatio).toFixed(1)), D: parseFloat((8.5 * learnRatio).toFixed(1)) },
          '0,1': { L: 0.1, R: parseFloat((9.0 * learnRatio).toFixed(1)), D: parseFloat((-8.0 * learnRatio).toFixed(1)) },
          '0,2': { L: 0.1, D: parseFloat((9.5 * learnRatio).toFixed(1)) },
          '1,0': { U: 0.1, D: parseFloat((9.0 * learnRatio).toFixed(1)), R: parseFloat((-8.0 * learnRatio).toFixed(1)) },
          '1,2': { U: 0.1, D: parseFloat((10.0 * learnRatio).toFixed(1)), L: 0.1 },
          '2,0': { U: 0.1, R: parseFloat((9.5 * learnRatio).toFixed(1)) },
          '2,1': { L: 0.1, R: parseFloat((10.0 * learnRatio).toFixed(1)), U: parseFloat((-8.0 * learnRatio).toFixed(1)) }
        });

        // Move robot step along the optimal learned path in the UI
        if (nextEpisode < 40) {
          // Early stage: Random movements
          const paths = [{ r: 0, c: 1 }, { r: 1, c: 0 }, { r: 0, c: 0 }];
          setAgentPos(paths[Math.floor(Math.random() * paths.length)]);
        } else {
          // Late stage: Exploit optimal learned path to goal (0,0 -> 0,1 -> 0,2 -> 1,2 -> 2,2)
          const steps = [
            { r: 0, c: 0 },
            { r: 0, c: 1 },
            { r: 0, c: 2 },
            { r: 1, c: 2 },
            { r: 2, c: 2 }
          ];
          // Cycle pos based on epoch mod steps length
          setAgentPos(steps[Math.floor(Date.now() / 400) % steps.length]);
        }

        if (nextEpisode >= 100) {
          setIsTraining(false);
          setAgentPos({ r: 2, c: 2 }); // Land at goal
          setFeedback('🎉 Q-Table trained successfully! The agent learned to assign high utility values to path actions leading to the Goal flag (Reward +100) and negative values to actions directing into the Pit hazard (-10).');
          setCompleted(true);
        }
      }, 150);
    }
    return () => clearTimeout(timer);
  }, [isTraining, episodes]);

  const startTraining = () => {
    if (completed) return;
    setIsTraining(true);
    setFeedback('⚙️ Bellman updates in progress: Q(s,a) = Q(s,a) + alpha * [R + gamma * max(Q(s\',a\')) - Q(s,a)]...');
  };

  const resetActivity = () => {
    setAgentPos({ r: 0, c: 0 });
    setEpisodes(0);
    setFeedback('');
    setCompleted(false);
    setQTable({
      '0,0': { R: 0.0, D: 0.0 },
      '0,1': { L: 0.0, R: 0.0, D: 0.0 },
      '0,2': { L: 0.0, D: 0.0 },
      '1,0': { U: 0.0, D: 0.0, R: 0.0 },
      '1,2': { U: 0.0, D: 0.0, L: 0.0 },
      '2,0': { U: 0.0, R: 0.0 },
      '2,1': { L: 0.0, R: 0.0, U: 0.0 }
    });
  };

  const renderCellContent = (r, c) => {
    if (r === agentPos.r && c === agentPos.c) {
      return <span className={styles.agentToken}>🤖</span>;
    }
    if (r === 1 && c === 1) {
      return <span className={styles.hazardToken}>🔥</span>;
    }
    if (r === 2 && c === 2) {
      return <span className={styles.goalToken}>🏁</span>;
    }
    
    // Display Q values inside ordinary grid cells
    const key = `${r},${c}`;
    const qData = qTable[key];
    if (!qData) return null;
    return (
      <div className={styles.qValsBox}>
        {Object.entries(qData).map(([dir, val]) => (
          <div key={dir} className={styles.qValLine} style={{ color: val > 5 ? '#10b981' : val < 0 ? '#ef4444' : 'inherit' }}>
            <span>{dir}:</span>
            <code>{val}</code>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🕹️ Grade 10 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: 3x3 grid layout */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>🗺️ Gridworld Environment</h2>
            <span className={styles.statusBadge}>Episodes: {episodes} / 100</span>
          </div>

          <div className={styles.gridContainer}>
            <div className={styles.gridBoard}>
              {[0, 1, 2].map(r => (
                <div key={r} className={styles.gridRow}>
                  {[0, 1, 2].map(c => (
                    <div
                      key={c}
                      className={`${styles.gridCell} ${r === 1 && c === 1 ? styles.cellPit : ''} ${r === 2 && c === 2 ? styles.cellGoal : ''}`}
                    >
                      <div className={styles.cellCoords}>({r},{c})</div>
                      {renderCellContent(r, c)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: training controls */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>⚙️ Q-Policy Controller</h2>
          <p className={styles.panelSubtitle}>Drive Bellman updates and explore value states:</p>

          <div className={styles.legendCard}>
            <div className={styles.legendItem}><span>🤖</span> Agent Start Coordinate (0,0)</div>
            <div className={styles.legendItem}><span>🔥</span> Pit Hazard (Reward -10)</div>
            <div className={styles.legendItem}><span>🏁</span> Goal Destination (Reward +100)</div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackInfo}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button
                className={styles.btnVerify}
                onClick={startTraining}
                disabled={isTraining}
              >
                {isTraining ? '⚙️ Training Agent...' : '▶️ Train Agent (100 Epochs)'}
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Simulator 🔄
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
            **Q-Learning** maps environmental States to optimal action utility coefficients (Q-values).
            Using temporal difference learning, agents update cell values based on reward feedback, transitioning from randomized explorations (Epsilon-greedy) to optimal policy route exploitations.
          </p>
        </div>
      </footer>
    </div>
  );
}
