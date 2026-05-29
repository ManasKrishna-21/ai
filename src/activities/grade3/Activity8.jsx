import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

const SENTENCES = [
  {
    text: "Can you please play my favorite happy song?",
    words: ["Can", "you", "please", "play", "my", "favorite", "happy", "song?"],
    keywords: ["play", "happy", "song?"],
    successResponse: "> Action: PLAY | Mood: HAPPY | Type: SONG"
  },
  {
    text: "I want to eat a large cheese pizza now.",
    words: ["I", "want", "to", "eat", "a", "large", "cheese", "pizza", "now."],
    keywords: ["eat", "large", "cheese", "pizza"],
    successResponse: "> Action: EAT | Size: LARGE | Type: CHEESE PIZZA"
  },
  {
    text: "Please set a timer for ten minutes.",
    words: ["Please", "set", "a", "timer", "for", "ten", "minutes."],
    keywords: ["set", "timer", "ten", "minutes."],
    successResponse: "> Action: SET | Target: TIMER | Value: 10 MINUTES"
  }
];

export default function Activity8() {
  const { markComplete } = useProgress(config.id);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState([]);
  
  const [aiOutput, setAiOutput] = useState("> Waiting for keywords...");
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const levelData = SENTENCES[currentIndex];

  const toggleWord = (word) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(prev => prev.filter(w => w !== word));
    } else {
      setSelectedWords(prev => [...prev, word]);
    }
  };

  const handleSubmit = () => {
    // Check if selectedWords match exactly the keywords
    const isCorrect = 
      selectedWords.length === levelData.keywords.length &&
      selectedWords.every(w => levelData.keywords.includes(w));

    if (isCorrect) {
      setAiOutput(levelData.successResponse);
      setFeedback({ type: 'success', msg: 'Correct! The AI understood your intent perfectly.' });
      
      setTimeout(() => {
        if (currentIndex < SENTENCES.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setSelectedWords([]);
          setAiOutput("> Waiting for keywords...");
          setFeedback(null);
        } else {
          setIsFinished(true);
          markComplete();
        }
      }, 3000);
    } else {
      setAiOutput("> Error: Intent Not Understood.");
      setFeedback({ type: 'error', msg: 'Not quite right. Select only the most important Action and Object words.' });
      
      setTimeout(() => {
        setFeedback(null);
      }, 2000);
    }
  };

  const handleReset = () => {
    setSelectedWords([]);
    setAiOutput("> Waiting for keywords...");
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 NLP Expert! 🎉</h2>
            <p>You know exactly how AI reads sentences.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Click the most important keywords that tell the AI what to do.</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.progressDots}>
          {SENTENCES.map((s, i) => (
            <div 
              key={i} 
              className={`
                ${styles.dot} 
                ${i === currentIndex ? styles.active : ''} 
                ${i < currentIndex ? styles.completed : ''}
              `} 
            />
          ))}
        </div>

        <div className={styles.sentenceBox}>
          {levelData.words.map((word, index) => (
            <span 
              key={index} 
              className={`${styles.word} ${selectedWords.includes(word) ? styles.selected : ''}`}
              onClick={() => toggleWord(word)}
            >
              {word}
            </span>
          ))}
        </div>

        <div className={styles.aiResponse}>
          {aiOutput}
        </div>

        <div className={styles.controls}>
          <button className={styles.btnReset} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnSubmit}`} onClick={handleSubmit}>Send to AI</button>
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
