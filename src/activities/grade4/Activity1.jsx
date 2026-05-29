import React, { useState } from 'react';
import styles from './Activity1.module.css';
import config from './Activity1.config.json';

const puzzles = [
  {
    id: 1,
    title: "The Ice Cream Rule (AND)",
    description: "You get ice cream if you eat your vegetables AND clean your room.",
    conditions: ["Eat Vegetables", "Clean Room"],
    operator: "AND",
    cases: [
      { cond1: true, cond2: true, expected: true },
      { cond1: true, cond2: false, expected: false },
      { cond1: false, cond2: true, expected: false },
      { cond1: false, cond2: false, expected: false },
    ]
  },
  {
    id: 2,
    title: "The Weekend Rule (OR)",
    description: "You can play video games if it's Saturday OR Sunday.",
    conditions: ["Is Saturday", "Is Sunday"],
    operator: "OR",
    cases: [
      { cond1: true, cond2: false, expected: true },
      { cond1: false, cond2: true, expected: true },
      { cond1: false, cond2: false, expected: false },
    ]
  },
  {
    id: 3,
    title: "The Umbrella Rule (NOT)",
    description: "You will take an umbrella if it is NOT sunny.",
    conditions: ["Is Sunny"],
    operator: "NOT",
    cases: [
      { cond1: true, expected: false },
      { cond1: false, expected: true },
    ]
  }
];

export default function Activity1() {
  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const puzzle = puzzles[currentPuzzle];

  const handleToggle = (caseIndex) => {
    setAnswers({
      ...answers,
      [caseIndex]: !answers[caseIndex]
    });
    setShowFeedback(false);
  };

  const checkAnswers = () => {
    let correct = true;
    puzzle.cases.forEach((c, index) => {
      const ans = answers[index] || false;
      if (ans !== c.expected) {
        correct = false;
      }
    });

    setIsCorrect(correct);
    setShowFeedback(true);
  };

  const nextPuzzle = () => {
    setAnswers({});
    setShowFeedback(false);
    if (currentPuzzle < puzzles.length - 1) {
      setCurrentPuzzle(currentPuzzle + 1);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
        <div className={styles.progress}>
          Puzzle {currentPuzzle + 1} of {puzzles.length}
        </div>
      </header>

      <div className={styles.puzzleCard}>
        <h2>{puzzle.title}</h2>
        <p className={styles.description}>{puzzle.description}</p>
        
        <table className={styles.truthTable}>
          <thead>
            <tr>
              {puzzle.conditions.map((cond, i) => (
                <th key={i}>{cond}</th>
              ))}
              <th>Result ({puzzle.operator})</th>
            </tr>
          </thead>
          <tbody>
            {puzzle.cases.map((c, index) => (
              <tr key={index}>
                <td className={c.cond1 ? styles.trueCell : styles.falseCell}>
                  {c.cond1 ? "✅ True" : "❌ False"}
                </td>
                {puzzle.operator !== "NOT" && (
                  <td className={c.cond2 ? styles.trueCell : styles.falseCell}>
                    {c.cond2 ? "✅ True" : "❌ False"}
                  </td>
                )}
                <td>
                  <button 
                    className={`${styles.toggleButton} ${answers[index] ? styles.btnTrue : styles.btnFalse}`}
                    onClick={() => handleToggle(index)}
                  >
                    {answers[index] ? "✅ True" : "❌ False"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.actions}>
          <button className={styles.checkButton} onClick={checkAnswers}>
            Check Answers
          </button>
        </div>

        {showFeedback && (
          <div className={`${styles.feedback} ${isCorrect ? styles.correct : styles.incorrect}`}>
            {isCorrect ? (
              <>
                <p>🎉 Excellent! You mastered the {puzzle.operator} logic!</p>
                {currentPuzzle < puzzles.length - 1 ? (
                  <button className={styles.nextButton} onClick={nextPuzzle}>Next Puzzle</button>
                ) : (
                  <p>🌟 You've completed all logic puzzles!</p>
                )}
              </>
            ) : (
              <p>🤔 Not quite right. Remember how the {puzzle.operator} rule works. Try changing your answers!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
