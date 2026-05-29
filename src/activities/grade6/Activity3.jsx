import React, { useState } from 'react';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const DATA_ITEMS = [
  { id: 'd1', value: '42', type: 'int' },
  { id: 'd2', value: '3.14', type: 'float' },
  { id: 'd3', value: '"hello"', type: 'str' },
  { id: 'd4', value: 'True', type: 'bool' },
  { id: 'd5', value: '"-15"', type: 'str' },
  { id: 'd6', value: '0.0', type: 'float' },
  { id: 'd7', value: 'False', type: 'bool' },
  { id: 'd8', value: '100', type: 'int' }
];

export default function Activity3() {
  const [step, setStep] = useState(1); // 1: Type sorter, 2: TypeError Quiz, 3: Completed
  const [sorted, setSorted] = useState({}); // itemId -> type
  const [selectedItem, setSelectedItem] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);

  const [feedback, setFeedback] = useState('');

  const selectItem = (item) => {
    setSelectedItem(item);
    setFeedback(`Selected item: \`${item.value}\`. Select one of the type bins below to sort it.`);
  };

  const sortItem = (targetType) => {
    if (!selectedItem) return;

    const nextSorted = { ...sorted, [selectedItem.id]: targetType };
    setSorted(nextSorted);
    setSelectedItem(null);

    // Check progress
    const correctCount = DATA_ITEMS.filter(d => nextSorted[d.id] === d.type).length;
    const totalSorted = Object.keys(nextSorted).length;

    if (totalSorted === DATA_ITEMS.length) {
      if (correctCount === DATA_ITEMS.length) {
        setFeedback('🎉 Fantastic! You sorted all primitive data types correctly.');
        setTimeout(() => {
          setStep(2);
          setFeedback('Now, try to solve this common programming error puzzle!');
        }, 2000);
      } else {
        setFeedback(`❌ Some items are incorrectly sorted. Reset and try again!`);
      }
    } else {
      setFeedback(`Sorted! ${DATA_ITEMS.length - totalSorted} items remaining.`);
    }
  };

  const checkQuiz = (opt) => {
    setQuizAnswer(opt);
    if (opt === 'type_error') {
      setFeedback('🎉 Correct! Python throws a TypeError because it does not know whether to perform math addition or string concatenation!');
      setTimeout(() => {
        setStep(3);
      }, 3000);
    } else {
      setFeedback('❌ Incorrect. In Python, a String and an Integer cannot be added together directly without typecasting!');
    }
  };

  const resetActivity = () => {
    setStep(1);
    setSorted({});
    setSelectedItem(null);
    setQuizAnswer(null);
    setFeedback('');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 6 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {step === 1 && (
        <div className={styles.panel}>
          <h2>Part 1: Data Type Sorting Bin</h2>
          <p>Click on a data value card, then click on the matching type bin to sort it. Watch out for quote marks!</p>

          <div className={styles.sortingArea}>
            <div className={styles.pool}>
              <h3>Values to Classify</h3>
              <div className={styles.poolGrid}>
                {DATA_ITEMS.map(d => {
                  const isSorted = sorted[d.id] !== undefined;
                  if (isSorted) return null;
                  return (
                    <button
                      key={d.id}
                      onClick={() => selectItem(d)}
                      className={`${styles.itemCard} ${selectedItem?.id === d.id ? styles.selectedCard : ''}`}
                    >
                      <code>{d.value}</code>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.binsRow}>
              <div className={styles.bin} onClick={() => sortItem('int')}>
                <h3>Integer (int)</h3>
                <p className={styles.binDesc}>Whole numbers</p>
                <div className={styles.binContent}>
                  {DATA_ITEMS.filter(d => sorted[d.id] === 'int').map(d => (
                    <span key={d.id} className={styles.placedItem}>{d.value}</span>
                  ))}
                </div>
              </div>

              <div className={styles.bin} onClick={() => sortItem('float')}>
                <h3>Float (float)</h3>
                <p className={styles.binDesc}>Decimals</p>
                <div className={styles.binContent}>
                  {DATA_ITEMS.filter(d => sorted[d.id] === 'float').map(d => (
                    <span key={d.id} className={styles.placedItem}>{d.value}</span>
                  ))}
                </div>
              </div>

              <div className={styles.bin} onClick={() => sortItem('str')}>
                <h3>String (str)</h3>
                <p className={styles.binDesc}>Text in quotes</p>
                <div className={styles.binContent}>
                  {DATA_ITEMS.filter(d => sorted[d.id] === 'str').map(d => (
                    <span key={d.id} className={styles.placedItem}>{d.value}</span>
                  ))}
                </div>
              </div>

              <div className={styles.bin} onClick={() => sortItem('bool')}>
                <h3>Boolean (bool)</h3>
                <p className={styles.binDesc}>True or False</p>
                <div className={styles.binContent}>
                  {DATA_ITEMS.filter(d => sorted[d.id] === 'bool').map(d => (
                    <span key={d.id} className={styles.placedItem}>{d.value}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button className={styles.btnReset} onClick={resetActivity}>
            Reset Bins 🔄
          </button>
        </div>
      )}

      {step === 2 && (
        <div className={styles.panel}>
          <h2>Part 2: TypeError Quiz</h2>
          <p>Imagine you run the following code in Python:</p>
          <div className={styles.codeSnippet}>
            <pre><code>{`x = "5"
y = 5
print(x + y)`}</code></pre>
          </div>
          <p>What is the output or result of this code?</p>

          <div className={styles.optionsList}>
            <button
              onClick={() => checkQuiz('55')}
              className={`${styles.optionBtn} ${quizAnswer === '55' ? styles.optWrong : ''}`}
            >
              A) "55" (String Concatenation)
            </button>
            <button
              onClick={() => checkQuiz('10')}
              className={`${styles.optionBtn} ${quizAnswer === '10' ? styles.optWrong : ''}`}
            >
              B) 10 (Math Addition)
            </button>
            <button
              onClick={() => checkQuiz('type_error')}
              className={`${styles.optionBtn} ${quizAnswer === 'type_error' ? styles.optCorrect : ''}`}
            >
              C) TypeError (Python throws an error)
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={styles.panel}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>📊💻✨</div>
            <h2>Data Types Master!</h2>
            <p>You categorized whole numbers, floats, string quotes, and booleans, and identified type casting operations successfully.</p>
            <button className={styles.btnReset} onClick={resetActivity}>
              Start Over 🔄
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <div className={styles.feedbackCard}>
          <p>{feedback}</p>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Programming languages use **Data Types** to know how to store and perform operations on values.
            For instance, adding two integers (`5 + 5`) returns `10`, but adding two strings (`"5" + "5"`) performs **concatenation** returning `"55"`.
            Python is **strongly typed**, meaning it won't let you perform arithmetic between mixed types (like strings and integers) without explicitly casting them first!
          </p>
        </div>
      </footer>
    </div>
  );
}
