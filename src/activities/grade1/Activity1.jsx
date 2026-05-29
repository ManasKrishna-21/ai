import React, { useState, useCallback, useRef, useEffect } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

const CORRECT_STEPS = [
  { id: 1, emoji: '🍽️', text: 'Place the plate on the table' },
  { id: 2, emoji: '🍞', text: 'Put a bread slice on the plate' },
  { id: 3, emoji: '🫙', text: 'Open the jam jar' },
  { id: 4, emoji: '🥄', text: 'Scoop jam with the spoon' },
  { id: 5, emoji: '🥄', text: 'Spread jam on the bread' },
  { id: 6, emoji: '🍞', text: 'Place another bread slice on top' },
  { id: 7, emoji: '🎉', text: 'Your sandwich is ready!' },
];

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function Activity1() {
  const [steps, setSteps] = useState(() => shuffleArray(CORRECT_STEPS));
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [shakeIndices, setShakeIndices] = useState([]);
  const [showHints, setShowHints] = useState(false);
  const dragNode = useRef(null);

  // Touch drag state
  const touchStartY = useRef(null);
  const touchCurrentIndex = useRef(null);

  const getStepStatus = useCallback(
    (step, index) => {
      if (!checked) return 'neutral';
      return step.id === index + 1 ? 'correct' : 'wrong';
    },
    [checked]
  );

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    dragNode.current = e.target;
    e.dataTransfer.effectAllowed = 'move';
    // Delay adding dragging class for smoother UX
    setTimeout(() => {
      if (dragNode.current) {
        dragNode.current.classList.add(styles.dragging);
      }
    }, 0);
  };

  const handleDragEnter = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    setDragOverIndex(index);
    const newSteps = [...steps];
    const draggedItem = newSteps[draggedIndex];
    newSteps.splice(draggedIndex, 1);
    newSteps.splice(index, 0, draggedItem);
    setSteps(newSteps);
    setDraggedIndex(index);
    setChecked(false);
    setCompleted(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragEnd = () => {
    if (dragNode.current) {
      dragNode.current.classList.remove(styles.dragging);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
    dragNode.current = null;
  };

  // Touch handlers for mobile drag and drop
  const handleTouchStart = (e, index) => {
    touchStartY.current = e.touches[0].clientY;
    touchCurrentIndex.current = index;
    setDraggedIndex(index);
  };

  const handleTouchMove = (e, index) => {
    if (touchStartY.current === null) return;
    const touchY = e.touches[0].clientY;
    const diff = touchY - touchStartY.current;
    const cardHeight = 72; // approximate card height
    const moveBy = Math.round(diff / cardHeight);
    const newIndex = Math.min(
      Math.max(0, touchCurrentIndex.current + moveBy),
      steps.length - 1
    );
    if (newIndex !== index && newIndex !== draggedIndex) {
      const newSteps = [...steps];
      const draggedItem = newSteps[draggedIndex];
      newSteps.splice(draggedIndex, 1);
      newSteps.splice(newIndex, 0, draggedItem);
      setSteps(newSteps);
      setDraggedIndex(newIndex);
      setChecked(false);
      setCompleted(false);
    }
  };

  const handleTouchEnd = () => {
    touchStartY.current = null;
    touchCurrentIndex.current = null;
    setDraggedIndex(null);
  };

  const handleCheckOrder = () => {
    setChecked(true);
    const allCorrect = steps.every((step, i) => step.id === i + 1);
    if (allCorrect) {
      setCompleted(true);
    } else {
      // Find wrong indices for shake animation
      const wrongIdx = steps
        .map((step, i) => (step.id !== i + 1 ? i : -1))
        .filter((i) => i !== -1);
      setShakeIndices(wrongIdx);
      setTimeout(() => setShakeIndices([]), 600);
    }
  };

  const handleShuffle = () => {
    setSteps(shuffleArray(CORRECT_STEPS));
    setChecked(false);
    setCompleted(false);
    setShakeIndices([]);
  };

  // Robot chef animation state based on highest correct consecutive steps
  const getProgressStage = () => {
    if (!checked) return 0;
    let stage = 0;
    for (let i = 0; i < steps.length; i++) {
      if (steps[i].id === i + 1) stage = i + 1;
      else break;
    }
    return stage;
  };

  const progressStage = getProgressStage();

  const robotEmojis = ['🤖', '🍽️', '🍞', '🫙', '🥄', '🥄', '🍞', '🎉'];
  const robotMessages = [
    'I\'m Robot Chef! Help me make a sandwich!',
    'Great! I placed the plate on the table!',
    'Yum! Bread slice is on the plate!',
    'Twist twist... jam jar is open!',
    'Scooping some delicious jam!',
    'Spreading jam evenly... yummy!',
    'Top bread is on! Almost done!',
    '🎊 PERFECT SANDWICH! You\'re amazing! 🎊',
  ];

  // Sandwich visual builder
  const renderSandwichVisual = () => {
    const layers = [];
    if (progressStage >= 1) layers.push({ key: 'plate', emoji: '🍽️', label: 'Plate' });
    if (progressStage >= 2) layers.push({ key: 'bread1', emoji: '🍞', label: 'Bottom Bread' });
    if (progressStage >= 3) layers.push({ key: 'jar', emoji: '🫙', label: 'Jam Jar Opened' });
    if (progressStage >= 4) layers.push({ key: 'scoop', emoji: '🥄', label: 'Jam Scooped' });
    if (progressStage >= 5) layers.push({ key: 'spread', emoji: '🟤', label: 'Jam Spread' });
    if (progressStage >= 6) layers.push({ key: 'bread2', emoji: '🍞', label: 'Top Bread' });
    if (progressStage >= 7) layers.push({ key: 'done', emoji: '🥪', label: 'Sandwich!' });

    return (
      <div className={styles.sandwichStack}>
        {layers.length === 0 ? (
          <div className={styles.emptyStack}>
            <span className={styles.emptyEmoji}>🤔</span>
            <p>Check your order to see me build!</p>
          </div>
        ) : (
          layers.map((layer, i) => (
            <div
              key={layer.key}
              className={styles.sandwichLayer}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <span className={styles.layerEmoji}>{layer.emoji}</span>
              <span className={styles.layerLabel}>{layer.label}</span>
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <div className={styles.activityContainer}>
      {/* Celebration Overlay */}
      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.confettiContainer}>
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className={styles.confettiPiece}
                style={{
                  '--x': `${Math.random() * 100}vw`,
                  '--delay': `${Math.random() * 2}s`,
                  '--duration': `${2 + Math.random() * 3}s`,
                  '--color': ['#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'][
                    i % 6
                  ],
                  '--rotation': `${Math.random() * 360}deg`,
                  '--size': `${8 + Math.random() * 12}px`,
                }}
              />
            ))}
          </div>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🏆</div>
            <h2 className={styles.celebrationTitle}>Amazing Job!</h2>
            <p className={styles.celebrationText}>
              You put all the steps in the perfect order!
              <br />
              You think like a computer scientist! 🧑‍💻
            </p>
            <button className={styles.celebrationButton} onClick={handleShuffle}>
              Play Again! 🔄
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={styles.activityHeader}>
        <div className={styles.headerBadge}>
          <span className={styles.badgeIcon}>🤖</span>
          <span className={styles.badgeText}>Activity {config.activityNumber}</span>
        </div>
        <h1 className={styles.activityTitle}>{config.title}</h1>
        <p className={styles.activityObjective}>{config.objective}</p>
        <div className={styles.headerMeta}>
          <span className={styles.metaChip}>
            <span className={styles.chipIcon}>⏱️</span> {config.duration}
          </span>
          <span className={styles.metaChip}>
            <span className={styles.chipIcon}>🧩</span> {config.category}
          </span>
          <span className={styles.metaChip}>
            <span className={styles.chipIcon}>⭐</span> {config.difficulty}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left: Drag and Drop Steps */}
        <div className={styles.stepsPanel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📋 Arrange the Steps!</h2>
            <p className={styles.panelSubtitle}>
              Drag and drop the steps in the correct order to make a sandwich
            </p>
          </div>
          <div className={styles.stepsList}>
            {steps.map((step, index) => {
              const status = getStepStatus(step, index);
              const isShaking = shakeIndices.includes(index);
              return (
                <div
                  key={step.id}
                  className={`${styles.stepCard} ${
                    status === 'correct'
                      ? styles.stepCorrect
                      : status === 'wrong'
                      ? styles.stepWrong
                      : ''
                  } ${isShaking ? styles.stepShake : ''} ${
                    draggedIndex === index ? styles.stepDragging : ''
                  } ${dragOverIndex === index ? styles.stepDragOver : ''}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragEnter={(e) => handleDragEnter(e, index)}
                  onDragOver={handleDragOver}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) => handleTouchStart(e, index)}
                  onTouchMove={(e) => handleTouchMove(e, index)}
                  onTouchEnd={handleTouchEnd}
                >
                  <div className={styles.stepNumber}>{index + 1}</div>
                  <div className={styles.stepEmoji}>{step.emoji}</div>
                  <div className={styles.stepText}>{step.text}</div>
                  <div className={styles.stepStatus}>
                    {status === 'correct' && <span className={styles.checkmark}>✅</span>}
                    {status === 'wrong' && <span className={styles.crossmark}>❌</span>}
                    {status === 'neutral' && <span className={styles.grabHandle}>⠿</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button className={styles.checkButton} onClick={handleCheckOrder}>
              ✨ Check Order
            </button>
            <button className={styles.shuffleButton} onClick={handleShuffle}>
              🔀 Shuffle
            </button>
          </div>
        </div>

        {/* Right: Robot Chef Area */}
        <div className={styles.robotPanel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>🤖 Robot Chef</h2>
            <p className={styles.panelSubtitle}>Watch me build your sandwich!</p>
          </div>

          <div className={styles.robotArea}>
            <div className={styles.robotCharacter}>
              <span className={styles.robotEmoji}>
                {robotEmojis[progressStage]}
              </span>
              <div className={styles.speechBubble}>
                <p>{robotMessages[progressStage]}</p>
              </div>
            </div>

            {/* Sandwich Visual */}
            {renderSandwichVisual()}

            {/* Progress Bar */}
            <div className={styles.progressSection}>
              <div className={styles.progressLabel}>
                Sandwich Progress: {progressStage}/{CORRECT_STEPS.length} steps
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${(progressStage / CORRECT_STEPS.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Hints Section */}
          <div className={styles.hintsSection}>
            <button
              className={styles.hintsToggle}
              onClick={() => setShowHints(!showHints)}
            >
              💡 {showHints ? 'Hide Hints' : 'Need a Hint?'}
            </button>
            {showHints && (
              <div className={styles.hintsList}>
                {config.hints.map((hint, i) => (
                  <div key={i} className={styles.hintCard}>
                    <span className={styles.hintBullet}>💡</span>
                    <span>{hint}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Concept Highlight */}
      <div className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div className={styles.conceptContent}>
          <h3 className={styles.conceptTitle}>Programming Concept: {config.programmingConcept}</h3>
          <p className={styles.conceptDescription}>
            An <strong>algorithm</strong> is a set of step-by-step instructions to complete a task.
            Just like you arranged steps to make a sandwich, computers follow algorithms to solve
            problems. Every step must be <strong>clear</strong>, <strong>complete</strong>, and in
            the <strong>right order</strong> — that's precision! 🎯
          </p>
          <div className={styles.conceptTags}>
            <span className={styles.conceptTag}>Algorithm</span>
            <span className={styles.conceptTag}>Sequencing</span>
            <span className={styles.conceptTag}>Precision</span>
            <span className={styles.conceptTag}>Step-by-Step</span>
          </div>
        </div>
      </div>

      {/* Success Criteria */}
      <div className={styles.criteriaCard}>
        <h3 className={styles.criteriaTitle}>🎯 What You'll Learn</h3>
        <div className={styles.criteriaList}>
          {config.successCriteria.map((criterion, i) => (
            <div key={i} className={styles.criteriaItem}>
              <span className={styles.criteriaCheck}>
                {completed ? '✅' : '⬜'}
              </span>
              <span>{criterion}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Activity1;
