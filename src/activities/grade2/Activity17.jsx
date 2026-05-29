import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';

const LEVELS = [
  { cheese: true, lettuce: false, tomato: false },
  { cheese: false, lettuce: true, tomato: true },
  { cheese: true, lettuce: true, tomato: true }
];

export default function Activity17() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  
  const [hasCheese, setHasCheese] = useState(false);
  const [hasLettuce, setHasLettuce] = useState(false);
  const [hasTomato, setHasTomato] = useState(false);
  
  const [builtBurger, setBuiltBurger] = useState(null); // Will hold array of icons when cooked
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const cookBurger = () => {
    // Top Bun, then conditional items, then Bottom Bun
    const burgerStack = ['🍔']; // Simplified, we will just show emojis stacked
    const stack = [];
    
    stack.push({ id: 'top', icon: '🍞', delay: 0.1 });
    
    if (hasTomato) stack.push({ id: 'tomato', icon: '🍅', delay: 0.2 });
    if (hasLettuce) stack.push({ id: 'lettuce', icon: '🥬', delay: 0.3 });
    if (hasCheese) stack.push({ id: 'cheese', icon: '🧀', delay: 0.4 });
    
    stack.push({ id: 'meat', icon: '🥩', delay: 0.5 });
    stack.push({ id: 'bottom', icon: '🍞', delay: 0.6 });

    setBuiltBurger(stack);

    // Evaluate
    if (hasCheese === levelData.cheese && 
        hasLettuce === levelData.lettuce && 
        hasTomato === levelData.tomato) {
      
      setFeedback({ type: 'success', msg: 'Correct! Parameters matched perfectly.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setHasCheese(false);
          setHasLettuce(false);
          setHasTomato(false);
          setBuiltBurger(null);
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 2000);
    } else {
      setFeedback({ type: 'error', msg: 'Not quite. Check the function parameters again.' });
      setTimeout(() => {
        setBuiltBurger(null);
        setFeedback(null);
      }, 2000);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Master Chef! 🎉</h2>
            <p>You learned how to pass parameters to functions.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>Burger Functions</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Set the arguments to match the function call.</p>
        <p style={{ fontWeight: 'bold' }}>Level {currentLevel + 1} of {LEVELS.length}</p>
      </div>

      <div className={styles.workspace}>
        
        <div className={styles.orderPanel}>
          <div className={styles.orderTitle}>Order Received:</div>
          
          <div className={styles.functionCall}>
            BuildBurger( <br/>
            &nbsp;&nbsp;<span className={styles.parameter}>cheese</span> = <span className={styles.value}>{levelData.cheese.toString()}</span>, <br/>
            &nbsp;&nbsp;<span className={styles.parameter}>lettuce</span> = <span className={styles.value}>{levelData.lettuce.toString()}</span>, <br/>
            &nbsp;&nbsp;<span className={styles.parameter}>tomato</span> = <span className={styles.value}>{levelData.tomato.toString()}</span> <br/>
            )
          </div>

          <div className={styles.burgerDisplay}>
            {builtBurger ? (
              builtBurger.map((item) => (
                <div 
                  key={item.id} 
                  className={styles.ingredient}
                  style={{ animationDelay: `${item.delay}s` }}
                >
                  {item.icon}
                </div>
              ))
            ) : (
              <span style={{ color: 'var(--text-secondary)', opacity: 0.5 }}>Waiting to cook...</span>
            )}
          </div>
        </div>

        <div className={styles.controlsPanel}>
          <div className={styles.orderTitle}>Your Parameters:</div>
          
          <div className={styles.paramRow}>
            <span>cheese</span>
            <button 
              className={`${styles.toggleBtn} ${hasCheese ? styles.true : styles.false}`}
              onClick={() => setHasCheese(!hasCheese)}
            >
              {hasCheese.toString()}
            </button>
          </div>

          <div className={styles.paramRow}>
            <span>lettuce</span>
            <button 
              className={`${styles.toggleBtn} ${hasLettuce ? styles.true : styles.false}`}
              onClick={() => setHasLettuce(!hasLettuce)}
            >
              {hasLettuce.toString()}
            </button>
          </div>

          <div className={styles.paramRow}>
            <span>tomato</span>
            <button 
              className={`${styles.toggleBtn} ${hasTomato ? styles.true : styles.false}`}
              onClick={() => setHasTomato(!hasTomato)}
            >
              {hasTomato.toString()}
            </button>
          </div>

          <button className={styles.btn} onClick={cookBurger}>
            Cook Burger
          </button>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

      </div>
    </div>
  );
}
