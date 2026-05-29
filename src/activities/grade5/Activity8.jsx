import React, { useState, useMemo } from 'react';
import config from './Activity8.config.json';
import styles from './Activity8.module.css';

const INITIAL_ROWS = [
  { id: 2, name: 'Alice', math: 85, science: 90, english: 95, totalForm: '', avgForm: '' },
  { id: 3, name: 'Bob', math: 75, science: 80, english: 85, totalForm: '', avgForm: '' },
  { id: 4, name: 'Charlie', math: 90, science: 85, english: 80, totalForm: '', avgForm: '' },
  { id: 5, name: 'David', math: 70, science: 75, english: 80, totalForm: '', avgForm: '' }
];

export default function Activity8() {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [showChart, setShowChart] = useState(false);

  // Validate formula format
  // For total: =SUM(B{id}:D{id}) or similar case-insensitive
  // For average: =AVERAGE(B{id}:D{id})
  const evaluateTotal = (row) => {
    const text = row.totalForm.trim().toUpperCase();
    if (!text.startsWith('=')) return 'NaN';
    const sumRegex = new RegExp(`^=SUM\\([B-D]${row.id}:[B-D]${row.id}\\)$`);
    if (sumRegex.test(text)) {
      return row.math + row.science + row.english;
    }
    return 'Formula Error';
  };

  const evaluateAvg = (row) => {
    const text = row.avgForm.trim().toUpperCase();
    if (!text.startsWith('=')) return 'NaN';
    const avgRegex = new RegExp(`^=AVERAGE\\([B-D]${row.id}:[B-D]${row.id}\\)$`);
    if (avgRegex.test(text)) {
      return Math.round((row.math + row.science + row.english) / 3);
    }
    return 'Formula Error';
  };

  const handleInputChange = (id, field, value) => {
    setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
    setFeedback('');
  };

  const checkFormulas = () => {
    const allTotalsCorrect = rows.every(r => evaluateTotal(r) !== 'Formula Error' && evaluateTotal(r) !== 'NaN');
    const allAvgsCorrect = rows.every(r => evaluateAvg(r) !== 'Formula Error' && evaluateAvg(r) !== 'NaN');

    if (allTotalsCorrect && allAvgsCorrect) {
      setFeedback('🎉 Perfect! All your formulas are syntactically correct and evaluated successfully.');
      setCompleted(true);
      setShowChart(true);
    } else {
      setFeedback('❌ Some formulas are incorrect or missing. Remember, formulas start with "=" and use correct cell ranges (e.g. "=SUM(B2:D2)").');
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Spreadsheet Editor */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📑 Student Grades Spreadsheet</h2>
          <p className={styles.panelSubtitle}>
            Write the correct formula in the <strong>Total (Col E)</strong> and <strong>Average (Col F)</strong> cells.
          </p>

          <div className={styles.tableWrapper}>
            <table className={styles.sheetTable}>
              <thead>
                <tr>
                  <th className={styles.cellHeader}></th>
                  <th className={styles.cellHeader}>A</th>
                  <th className={styles.cellHeader}>B</th>
                  <th className={styles.cellHeader}>C</th>
                  <th className={styles.cellHeader}>D</th>
                  <th className={styles.cellHeader}>E</th>
                  <th className={styles.cellHeader}>F</th>
                </tr>
                <tr>
                  <th>1</th>
                  <th>Student Name</th>
                  <th>Math</th>
                  <th>Science</th>
                  <th>English</th>
                  <th>Total</th>
                  <th>Average</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const calculatedTotal = evaluateTotal(row);
                  const calculatedAvg = evaluateAvg(row);
                  
                  return (
                    <tr key={row.id}>
                      <td className={styles.cellRowHeader}>{row.id}</td>
                      <td>👤 {row.name}</td>
                      <td>{row.math}</td>
                      <td>{row.science}</td>
                      <td>{row.english}</td>
                      <td className={calculatedTotal === 'Formula Error' ? styles.cellErr : styles.cellVal}>
                        <input
                          type="text"
                          value={row.totalForm}
                          onChange={(e) => handleInputChange(row.id, 'totalForm', e.target.value)}
                          placeholder={`=SUM(B${row.id}:D${row.id})`}
                          className={styles.cellInput}
                        />
                        <span className={styles.cellResult}>
                          Val: {calculatedTotal}
                        </span>
                      </td>
                      <td className={calculatedAvg === 'Formula Error' ? styles.cellErr : styles.cellVal}>
                        <input
                          type="text"
                          value={row.avgForm}
                          onChange={(e) => handleInputChange(row.id, 'avgForm', e.target.value)}
                          placeholder={`=AVERAGE(B${row.id}:D${row.id})`}
                          className={styles.cellInput}
                        />
                        <span className={styles.cellResult}>
                          Val: {calculatedAvg}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={checkFormulas}>
              ⚡ Calculate & Validate
            </button>
            <button className={styles.btnReset} onClick={() => { setRows(INITIAL_ROWS); setShowChart(false); setCompleted(false); setFeedback(''); }}>
              Reset Spreadsheet 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        {/* Right: Charts and Visualizations */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📈 Interactive Visualizer</h2>
          <p className={styles.panelSubtitle}>Visualize class grades once formulas are validated.</p>

          {!showChart ? (
            <div className={styles.emptyChart}>
              <p>📭 Complete the spreadsheet formulas on the left to unlock chart analysis.</p>
            </div>
          ) : (
            <div className={styles.chartBox}>
              <h3>Class Average Comparison</h3>
              <div className={styles.barChart}>
                {rows.map((row) => {
                  const avg = evaluateAvg(row);
                  return (
                    <div key={row.id} className={styles.barRow}>
                      <span className={styles.barLabel}>{row.name}</span>
                      <div className={styles.barWrapper}>
                        <div className={styles.bar} style={{ width: `${avg}%` }} />
                      </div>
                      <span className={styles.barValue}>{avg}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>📊📈</div>
            <h2>Spreadsheet Analyst!</h2>
            <p>You used SUM and AVERAGE formulas with correct cell ranges to calculate student statistics!</p>
            <button className={styles.btnResetGame} onClick={() => { setCompleted(false); setRows(INITIAL_ROWS); setShowChart(false); }}>
              Reset & Try Again 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            A **spreadsheet** uses cell coordinates (like B2) to reference specific data.
            By using standard formulas such as **SUM** (to add numbers) and **AVERAGE** (to find the mean), we can automate complex mathematical operations. Since formulas reference cell names rather than static numbers, updating any value recalculates everything instantly!
          </p>
        </div>
      </footer>
    </div>
  );
}
