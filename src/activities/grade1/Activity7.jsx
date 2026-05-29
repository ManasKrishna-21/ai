import React, { useState, useEffect } from 'react';
import { GripVertical } from 'lucide-react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity7.config.json';
import styles from './Activity7.module.css';

// The correct logical order
const CORRECT_ORDER = ['step1', 'step2', 'step3', 'step4'];

const INITIAL_STEPS = [
  { id: 'step4', icon: '🧊', text: 'Add ice and drink!' }, // End
  { id: 'step1', icon: '🍋', text: 'Cut the lemons' }, // Start
  { id: 'step3', icon: '🥄', text: 'Stir in sugar and water' }, // Middle
  { id: 'step2', icon: '✊', text: 'Squeeze lemons into a pitcher' }, // Middle
];

export default function Activity7() {
  const { markComplete } = useProgress(config.id);
  
  const [steps, setSteps] = useState(INITIAL_STEPS);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    // Needed for Firefox
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", e.target.parentNode);
    e.dataTransfer.setDragImage(e.target.parentNode, 20, 20);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null) return;
    if (draggedIndex === index) return;

    // Swap items in the list
    const newSteps = [...steps];
    const draggedItem = newSteps[draggedIndex];
    newSteps.splice(draggedIndex, 1);
    newSteps.splice(index, 0, draggedItem);

    setDraggedIndex(index);
    setSteps(newSteps);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setFeedback(null); // Clear feedback when they adjust
  };

  const checkRecipe = () => {
    const currentOrder = steps.map(s => s.id);
    let isCorrect = true;
    let errorMsg = "";

    // Simple heuristic checks for educational feedback
    if (currentOrder[0] !== 'step1') {
      isCorrect = false;
      errorMsg = "Wait, you can't start with that! You need to prepare the lemons first.";
    } else if (currentOrder.indexOf('step2') > currentOrder.indexOf('step3')) {
      isCorrect = false;
      errorMsg = "Oops! You added water and sugar before getting the lemon juice out!";
    } else if (currentOrder[currentOrder.length - 1] !== 'step4') {
      isCorrect = false;
      errorMsg = "You can't drink it until everything else is mixed!";
    }

    if (isCorrect) {
      setFeedback({ type: 'success', msg: '🎉 Perfect! The recipe is debugged and the lemonade is delicious!' });
      markComplete();
    } else {
      setFeedback({ type: 'error', msg: errorMsg || 'Something is still out of order. Keep debugging!' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        <div className={styles.header}>
          <h3>Lemonade Algorithm</h3>
          <p>Drag and drop the steps to fix the bugs in this recipe.</p>
        </div>

        <div className={styles.recipeList}>
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`${styles.recipeStep} ${draggedIndex === index ? styles.dragging : ''}`}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
            >
              <div className={styles.dragHandle}>
                <GripVertical />
              </div>
              <div className={styles.stepIcon}>{step.icon}</div>
              <div className={styles.stepText}>{step.text}</div>
            </div>
          ))}
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={styles.btnTest} onClick={checkRecipe}>
            Test Recipe
          </button>
        </div>

      </div>
    </div>
  );
}
