import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity10.config.json';
import styles from './Activity10.module.css';

const LEVELS = [
  {
    story: ["Once upon a time, a brave ", "blank1", " traveled to outer ", "blank2", "."],
    blanks: [
      { id: 'blank1', answer: 'astronaut' },
      { id: 'blank2', answer: 'space' }
    ],
    options: ['astronaut', 'farmer', 'space', 'ocean', 'cow'],
  },
  {
    story: ["The hungry dog barked at the ", "blank1", " and wanted to eat a big ", "blank2", "."],
    blanks: [
      { id: 'blank1', answer: 'mailman' },
      { id: 'blank2', answer: 'bone' }
    ],
    options: ['mailman', 'cloud', 'bone', 'car', 'tree'],
  }
];

export default function Activity10() {
  const { markComplete } = useProgress(config.id);
  
  const [currentLevel, setCurrentLevel] = useState(0);
  const [answers, setAnswers] = useState({}); // { blankId: value }
  const [activeBlank, setActiveBlank] = useState('blank1');
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = LEVELS[currentLevel];

  const handleOptionClick = (option) => {
    if (!activeBlank || feedback) return;

    const newAnswers = { ...answers, [activeBlank]: option };
    setAnswers(newAnswers);

    // Auto-advance active blank
    const currentIndex = levelData.blanks.findIndex(b => b.id === activeBlank);
    if (currentIndex < levelData.blanks.length - 1) {
      setActiveBlank(levelData.blanks[currentIndex + 1].id);
    } else {
      // If all filled, check
      checkAnswers(newAnswers);
    }
  };

  const checkAnswers = (currentAnswers) => {
    const isCorrect = levelData.blanks.every(b => currentAnswers[b.id] === b.answer);

    if (isCorrect) {
      setFeedback({ type: 'success', msg: 'Great! The AI generated a story that makes perfect sense.' });
      
      setTimeout(() => {
        if (currentLevel < LEVELS.length - 1) {
          setCurrentLevel(prev => prev + 1);
          setAnswers({});
          setActiveBlank('blank1');
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 3000);
    } else {
      setFeedback({ type: 'error', msg: 'Hmm, that story doesn\'t make sense. Try picking words that fit the pattern.' });
      
      setTimeout(() => {
        setAnswers({});
        setActiveBlank('blank1');
        setFeedback(null);
      }, 2500);
    }
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 AI Storyteller! 🎉</h2>
            <p>You learned how Generative AI uses context to predict the next word.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Pick words that make sense for the context to generate a story.</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.storyBox}>
          {levelData.story.map((part, index) => {
            if (part.startsWith('blank')) {
              return (
                <span 
                  key={index} 
                  className={`
                    ${styles.blank} 
                    ${answers[part] ? styles.filled : ''} 
                    ${activeBlank === part ? styles.active : ''}
                  `}
                  onClick={() => { if (!feedback) setActiveBlank(part); }}
                >
                  {answers[part] || "_______"}
                </span>
              );
            }
            return <span key={index}>{part}</span>;
          })}
        </div>

        <div className={styles.optionsArea}>
          {levelData.options.map((option, index) => (
            <button 
              key={index} 
              className={styles.optionBtn}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </button>
          ))}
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
