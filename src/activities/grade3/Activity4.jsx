import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const SCENARIOS = [
  { id: 's1', label: 'Finding the fastest route home', icon: '🚗', matchId: 'ai1' },
  { id: 's2', label: 'Asking your phone for the weather', icon: '📱', matchId: 'ai2' },
  { id: 's3', label: 'Suggesting a new show to watch', icon: '📺', matchId: 'ai3' },
  { id: 's4', label: 'Unlocking phone with your face', icon: '🤳', matchId: 'ai4' }
];

const AI_TECH = [
  { id: 'ai1', label: 'Navigation AI', subtext: 'Calculates shortest paths' },
  { id: 'ai2', label: 'Voice Assistant', subtext: 'Understands spoken words' },
  { id: 'ai3', label: 'Recommendation AI', subtext: 'Learns what you like' },
  { id: 'ai4', label: 'Computer Vision', subtext: 'Recognizes faces and images' }
];

export default function Activity4() {
  const { markComplete } = useProgress(config.id);
  
  const [displayTech, setDisplayTech] = useState([]);
  
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [selectedTech, setSelectedTech] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]); 
  
  const [feedback, setFeedback] = useState(null);
  const [errorPair, setErrorPair] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Scramble AI Tech side
    setDisplayTech([...AI_TECH].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    if (selectedScenario && selectedTech) {
      if (selectedScenario.matchId === selectedTech.id) {
        // Match!
        setMatchedPairs(prev => [...prev, selectedScenario.id]);
        setFeedback({ type: 'success', msg: 'Great match!' });
        setSelectedScenario(null);
        setSelectedTech(null);
        
        if (matchedPairs.length + 1 === SCENARIOS.length) {
          setTimeout(() => {
            setIsFinished(true);
            markComplete();
          }, 1000);
        }
      } else {
        // No match
        setFeedback({ type: 'error', msg: 'Not quite. Think about what the AI is actually doing.' });
        setErrorPair({ scenario: selectedScenario.id, tech: selectedTech.id });
        
        setTimeout(() => {
          setSelectedScenario(null);
          setSelectedTech(null);
          setErrorPair(null);
          setFeedback(null);
        }, 1500);
      }
    }
  }, [selectedScenario, selectedTech, matchedPairs.length, markComplete]);

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Real World AI Expert! 🎉</h2>
            <p>You connected everyday scenarios to the AI powering them.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Match the Everyday Scenario to the AI Technology.</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.matchingArea}>
          
          {/* Left Column: Scenarios */}
          <div className={styles.column}>
            <div className={styles.columnTitle}>Everyday Scenario</div>
            {SCENARIOS.map(scenario => (
              <div
                key={scenario.id}
                className={`
                  ${styles.scenarioCard} 
                  ${selectedScenario?.id === scenario.id ? styles.selected : ''}
                  ${matchedPairs.includes(scenario.id) ? styles.matched : ''}
                  ${errorPair?.scenario === scenario.id ? styles.error : ''}
                `}
                onClick={() => {
                  if (!matchedPairs.includes(scenario.id) && !errorPair) {
                    setSelectedScenario(scenario);
                    setFeedback(null);
                  }
                }}
              >
                <span className={styles.icon}>{scenario.icon}</span>
                <span className={styles.text}>{scenario.label}</span>
              </div>
            ))}
          </div>

          {/* Right Column: AI Tech */}
          <div className={styles.column}>
            <div className={styles.columnTitle}>AI Technology</div>
            {displayTech.map(tech => (
              <div
                key={tech.id}
                className={`
                  ${styles.aiCard} 
                  ${selectedTech?.id === tech.id ? styles.selected : ''}
                  ${matchedPairs.some(mId => SCENARIOS.find(s => s.id === mId).matchId === tech.id) ? styles.matched : ''}
                  ${errorPair?.tech === tech.id ? styles.error : ''}
                `}
                onClick={() => {
                  if (!matchedPairs.some(mId => SCENARIOS.find(s => s.id === mId).matchId === tech.id) && !errorPair) {
                    setSelectedTech(tech);
                    setFeedback(null);
                  }
                }}
              >
                <div className={styles.text}>
                  <span>{tech.label}</span>
                  <span className={styles.subtext}>{tech.subtext}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {feedback ? (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        ) : (
          <div className={styles.feedback} />
        )}

      </div>
    </div>
  );
}
