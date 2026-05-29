import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity15.config.json';
import styles from './Activity15.module.css';

// 5 Levels of Pattern Recognition (Odd One Out)
const LEVELS = [
  {
    rule: "All are fruit",
    items: [
      { id: '1', icon: '🍎', isOdd: false },
      { id: '2', icon: '🍌', isOdd: false },
      { id: '3', icon: '⚽', isOdd: true }, // Not a fruit
      { id: '4', icon: '🍇', isOdd: false },
    ]
  },
  {
    rule: "All are animals",
    items: [
      { id: '1', icon: '🐶', isOdd: false },
      { id: '2', icon: '🐱', isOdd: false },
      { id: '3', icon: '🦁', isOdd: false },
      { id: '4', icon: '🚗', isOdd: true }, // Not an animal
    ]
  },
  {
    rule: "All are red",
    items: [
      { id: '1', icon: '🍓', isOdd: false },
      { id: '2', icon: '🍅', isOdd: false },
      { id: '3', icon: '🥒', isOdd: true }, // Not red
      { id: '4', icon: '🚒', isOdd: false },
    ]
  },
  {
    rule: "All are vehicles",
    items: [
      { id: '1', icon: '✈️', isOdd: false },
      { id: '2', icon: '🚲', isOdd: false },
      { id: '3', icon: '🛸', isOdd: false },
      { id: '4', icon: '🏠', isOdd: true }, // Not a vehicle
    ]
  },
  {
    rule: "All fly",
    items: [
      { id: '1', icon: '🦅', isOdd: false },
      { id: '2', icon: '🦋', isOdd: false },
      { id: '3', icon: '🐢', isOdd: true }, // Does not fly
      { id: '4', icon: '🦇', isOdd: false },
    ]
  }
];

export default function Activity15() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [items, setItems] = useState([]);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', msg: string }
  const [clickedItem, setClickedItem] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (currentLevel < LEVELS.length) {
      // Shuffle items for current level
      const shuffled = [...LEVELS[currentLevel].items].sort(() => Math.random() - 0.5);
      setItems(shuffled);
    }
  }, [currentLevel]);

  const handleItemClick = (item) => {
    if (feedback?.type === 'success' || isFinished) return;
    
    setClickedItem(item.id);

    if (item.isOdd) {
      setFeedback({ type: 'success', msg: 'Correct! That is the odd one out (the bug!).' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setFeedback(null);
          setClickedItem(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 1500);
    } else {
      setFeedback({ type: 'error', msg: 'Nope, that follows the rule. Find the one that is different!' });
      setTimeout(() => {
        setFeedback(null);
        setClickedItem(null);
      }, 1500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Bug Finder Supreme! 🎉</h2>
            <p>You found all the odd items that didn't follow the rules.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div className={styles.levelIndicator}>
          Level {currentLevel + 1} of {LEVELS.length}
        </div>

        <div style={{ textAlign: 'center' }}>
          <h3 style={{ margin: 0 }}>Find the Bug!</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Click the item that doesn't belong with the others.</p>
        </div>

        <div className={styles.grid}>
          {items.map(item => {
            const isClicked = clickedItem === item.id;
            let btnClass = styles.itemBtn;
            if (isClicked) {
              btnClass += item.isOdd ? ` ${styles.correct}` : ` ${styles.wrong}`;
            }

            return (
              <button 
                key={item.id} 
                className={btnClass}
                onClick={() => handleItemClick(item)}
              >
                {item.icon}
              </button>
            );
          })}
        </div>

        <div className={styles.feedbackContainer}>
          {feedback ? (
            <div className={`${styles.feedback} ${styles[feedback.type]}`}>
              {feedback.msg}
            </div>
          ) : (
            <div className={styles.feedback} /> // Spacer
          )}
        </div>

      </div>
    </div>
  );
}
