import React, { useState } from 'react';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

const LAYERS = [
  { id: 'app', name: 'Layer 4: Application Layer', desc: 'What the user sees and interacts with (apps, games, websites).', color: '#ec4899' },
  { id: 'code', name: 'Layer 3: High-Level Code', desc: 'Readable code written by programmers (Python, JavaScript).', color: '#3b82f6' },
  { id: 'binary', name: 'Layer 2: Machine Code', desc: 'The binary instructions that the CPU understands (1s and 0s).', color: '#f59e0b' },
  { id: 'hardware', name: 'Layer 1: Hardware Gates', desc: 'The physical chips and transistors that pulse electricity.', color: '#10b981' }
];

const CARDS = [
  { id: 'card1', text: 'YouTube App', category: 'app', icon: '📺' },
  { id: 'card2', text: 'Minecraft Game', category: 'app', icon: '🎮' },
  { id: 'card3', text: 'print("Hello World")', category: 'code', icon: '🐍' },
  { id: 'card4', text: 'if score > 10:', category: 'code', icon: '📜' },
  { id: 'card5', text: '01001000 01000101', category: 'binary', icon: '🔢' },
  { id: 'card6', text: 'Hexadecimal Instruction', category: 'binary', icon: '⚙️' },
  { id: 'card7', text: 'Silicon Transistors', category: 'hardware', icon: '🔌' },
  { id: 'card8', text: 'Logic Gates (AND/OR)', category: 'hardware', icon: '💡' }
];

export default function Activity5() {
  const [placedCards, setPlacedCards] = useState({}); // cardId -> layerId
  const [selectedCard, setSelectedCard] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [showTraceAnimation, setShowTraceAnimation] = useState(false);
  const [traceStep, setTraceStep] = useState(0);

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setFeedback(`Selected "${card.text}". Now click the correct Abstraction Layer to place it.`);
  };

  const handleLayerClick = (layerId) => {
    if (!selectedCard) {
      setFeedback('Select a card first, then click a layer to place it.');
      return;
    }

    setPlacedCards((prev) => {
      const updated = { ...prev, [selectedCard.id]: layerId };
      
      // Check if all cards placed
      const allPlaced = CARDS.every(c => updated[c.id]);
      if (allPlaced) {
        // Validate all
        const allCorrect = CARDS.every(c => updated[c.id] === c.category);
        if (allCorrect) {
          setCompleted(true);
          setFeedback('🎉 Outstanding! You placed all concepts in their correct abstraction layer!');
        } else {
          setFeedback('❌ Some cards are in the wrong layers. Check their descriptions and try again!');
        }
      } else {
        setFeedback(`Placed "${selectedCard.text}" in ${LAYERS.find(l => l.id === layerId).name}.`);
      }
      return updated;
    });

    setSelectedCard(null);
  };

  const resetActivity = () => {
    setPlacedCards({});
    setSelectedCard(null);
    setFeedback('');
    setCompleted(false);
    setShowTraceAnimation(false);
    setTraceStep(0);
  };

  const runTraceDemo = () => {
    setShowTraceAnimation(true);
    setTraceStep(1);
    
    setTimeout(() => setTraceStep(2), 2000);
    setTimeout(() => setTraceStep(3), 4000);
    setTimeout(() => setTraceStep(4), 6000);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📜 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Abstraction Tower */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗼 Abstraction Tower</h2>
          <p className={styles.panelSubtitle}>Place computing concepts in their appropriate levels of abstraction.</p>

          <div className={styles.tower}>
            {LAYERS.map((layer) => {
              const cardsInLayer = CARDS.filter(c => placedCards[c.id] === layer.id);
              return (
                <div
                  key={layer.id}
                  className={styles.layerRow}
                  style={{ borderLeft: `6px solid ${layer.color}` }}
                  onClick={() => handleLayerClick(layer.id)}
                >
                  <div className={styles.layerHeader}>
                    <h3 className={styles.layerName} style={{ color: layer.color }}>{layer.name}</h3>
                    <p className={styles.layerDesc}>{layer.desc}</p>
                  </div>
                  <div className={styles.dropZone}>
                    {cardsInLayer.length === 0 ? (
                      <span className={styles.dropPlaceholder}>Empty slot (Click here to place selected card)</span>
                    ) : (
                      <div className={styles.placedCardsList}>
                        {cardsInLayer.map(c => (
                          <div key={c.id} className={styles.placedCard}>
                            {c.icon} {c.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Unplaced Cards & Commands */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗂️ Computing Concepts</h2>
          <p className={styles.panelSubtitle}>Click a card, then click a slot in the tower.</p>

          <div className={styles.cardsContainer}>
            {CARDS.map((card) => {
              const isPlaced = placedCards[card.id] !== undefined;
              if (isPlaced) return null;
              return (
                <button
                  key={card.id}
                  className={`${styles.cardBtn} ${selectedCard?.id === card.id ? styles.cardBtnSelected : ''}`}
                  onClick={() => handleCardClick(card)}
                >
                  <span className={styles.cardIcon}>{card.icon}</span>
                  <span className={styles.cardText}>{card.text}</span>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : ''}`}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && !showTraceAnimation && (
            <button className={styles.btnTrace} onClick={runTraceDemo}>
              ⚡ Run Abstraction Trace Demo
            </button>
          )}

          {showTraceAnimation && (
            <div className={styles.traceContainer}>
              <h3>Trace Demo: Typing a Message</h3>
              <div className={styles.traceSteps}>
                <div className={`${styles.traceStep} ${traceStep >= 1 ? styles.traceStepActive : ''}`}>
                  <span className={styles.stepNum}>4</span>
                  <div>
                    <strong>Application Layer:</strong>
                    <p>You type "Hi" on Minecraft chat screen.</p>
                  </div>
                </div>
                <div className={`${styles.traceStep} ${traceStep >= 2 ? styles.traceStepActive : ''}`}>
                  <span className={styles.stepNum}>3</span>
                  <div>
                    <strong>High-Level Code:</strong>
                    <p>The code runs: <code>sendMessage("Hi")</code></p>
                  </div>
                </div>
                <div className={`${styles.traceStep} ${traceStep >= 3 ? styles.traceStepActive : ''}`}>
                  <span className={styles.stepNum}>2</span>
                  <div>
                    <strong>Machine Code:</strong>
                    <p>The CPU compiles the text to binary: <code>01001000 01001001</code></p>
                  </div>
                </div>
                <div className={`${styles.traceStep} ${traceStep >= 4 ? styles.traceStepActive : ''}`}>
                  <span className={styles.stepNum}>1</span>
                  <div>
                    <strong>Hardware Layer:</strong>
                    <p>Electricity pulses through transistors inside the memory chips.</p>
                  </div>
                </div>
              </div>
              {traceStep === 4 && (
                <button className={styles.btnReset} onClick={resetActivity}>
                  Start Over 🔄
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Abstraction** is the act of hiding complex implementation details and showing only the essential features to the user.
            In computing, we build layers of abstraction so we don't have to think about electrical signals and binary digits while browsing web pages or playing games!
          </p>
        </div>
      </footer>
    </div>
  );
}
