import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

// Story Tree
const STORY = {
  start: {
    text: "You are walking in the magical forest. You come to a fork in the road.",
    icon: "🌲",
    choices: [
      { text: "Take the left path", condition: "IF left", next: "left_path" },
      { text: "Take the right path", condition: "IF right", next: "right_path" }
    ]
  },
  left_path: {
    text: "You found a sleepy dragon! It blocks the way.",
    icon: "🐉",
    choices: [
      { text: "Sing a lullaby", condition: "IF sing", next: "sing_dragon" },
      { text: "Sneak past", condition: "IF sneak", next: "sneak_dragon" }
    ]
  },
  right_path: {
    text: "You found a mysterious treasure chest!",
    icon: "🧰",
    choices: [
      { text: "Open it", condition: "IF open", next: "open_chest" },
      { text: "Leave it alone", condition: "IF leave", next: "leave_chest" }
    ]
  },
  // Endings
  sing_dragon: {
    text: "THEN the dragon falls into a deep sleep. You walk past safely and win!",
    icon: "💤",
    isEnd: true
  },
  sneak_dragon: {
    text: "THEN you step on a twig! The dragon wakes up and chases you home. Try again!",
    icon: "🏃",
    isEnd: true
  },
  open_chest: {
    text: "THEN you find it's full of magical candy! You win!",
    icon: "🍬",
    isEnd: true
  },
  leave_chest: {
    text: "THEN you walk home safely, but you wonder what was inside forever. Try again!",
    icon: "🏠",
    isEnd: true
  }
};

export default function Activity9() {
  const { markComplete } = useProgress(config.id);
  const [currentNodeId, setCurrentNodeId] = useState('start');

  const currentNode = STORY[currentNodeId];

  const handleChoice = (nextNodeId) => {
    setCurrentNodeId(nextNodeId);
    
    // If it's an ending, mark the activity complete
    if (STORY[nextNodeId].isEnd) {
      markComplete();
    }
  };

  const handleRestart = () => {
    setCurrentNodeId('start');
  };

  return (
    <div className={styles.container}>
      <div className={styles.storyBook}>
        
        <div className={styles.storyImage}>
          {currentNode.icon}
        </div>

        <div className={`${styles.storyContent} ${currentNode.isEnd ? styles.endScreen : ''}`}>
          <div className={styles.storyText}>
            {currentNode.text}
          </div>

          {!currentNode.isEnd && (
            <div className={styles.choices}>
              {currentNode.choices.map((choice, index) => (
                <button
                  key={index}
                  className={styles.choiceBtn}
                  onClick={() => handleChoice(choice.next)}
                >
                  <span className={styles.conditionHighlight}>{choice.condition}</span>
                  {choice.text.replace(choice.condition, '')}
                </button>
              ))}
            </div>
          )}

          {currentNode.isEnd && (
            <div style={{ marginTop: '1rem' }}>
              <button className={styles.restartBtn} onClick={handleRestart}>
                Play Again to see other endings
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
