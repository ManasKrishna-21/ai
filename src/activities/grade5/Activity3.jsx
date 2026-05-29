import React, { useState } from 'react';
import config from './Activity3.config.json';
import styles from './Activity3.module.css';

const MOCK_RAW_DATA = [
  { id: 1, name: 'Alice', subject: 'Math', screenTime: '2', hasError: false },
  { id: 2, name: 'Bob', subject: 'Scyence', screenTime: '4', hasError: true, errorType: 'typo', field: 'subject', correctedValue: 'Science' },
  { id: 3, name: 'Charlie', subject: 'English', screenTime: 'twenty', hasError: true, errorType: 'string_number', field: 'screenTime', correctedValue: '20' },
  { id: 4, name: 'David', subject: 'Math', screenTime: '-5', hasError: true, errorType: 'negative', field: 'screenTime', correctedValue: '5' },
  { id: 5, name: 'Eva', subject: 'History', screenTime: '', hasError: true, errorType: 'missing', field: 'screenTime', correctedValue: '3' },
  { id: 6, name: 'Frank', subject: 'Science', screenTime: '3', hasError: false }
];

const CORRECT_SUBJECTS = ['Math', 'Science', 'English', 'History'];

export default function Activity3() {
  const [step, setStep] = useState(1); // 1: Intro, 2: Collection, 3: Cleaning, 4: Analysis
  const [data, setData] = useState(MOCK_RAW_DATA);
  const [editingRow, setEditingRow] = useState(null);
  const [editSubject, setEditSubject] = useState('');
  const [editScreenTime, setEditScreenTime] = useState('');
  const [cleanedCount, setCleanedCount] = useState(0);
  const [showHints, setShowHints] = useState(false);

  const startSurvey = () => {
    setStep(2);
  };

  const proceedToCleaning = () => {
    setStep(3);
  };

  const handleEditRow = (row) => {
    setEditingRow(row.id);
    setEditSubject(row.subject);
    setEditScreenTime(row.screenTime);
  };

  const saveRow = (id) => {
    const updated = data.map((row) => {
      if (row.id === id) {
        let isCorrected = false;
        if (row.hasError) {
          if (row.field === 'subject' && editSubject === row.correctedValue) {
            isCorrected = true;
          }
          if (row.field === 'screenTime') {
            if (row.errorType === 'missing') {
              const num = Number(editScreenTime);
              if (editScreenTime !== '' && !isNaN(num) && num >= 0 && num <= 24) {
                isCorrected = true;
              }
            } else if (editScreenTime === row.correctedValue) {
              isCorrected = true;
            }
          }
        }
        
        return {
          ...row,
          subject: editSubject,
          screenTime: editScreenTime,
          hasError: row.hasError ? !isCorrected : false
        };
      }
      return row;
    });

    setData(updated);
    setEditingRow(null);

    // Calculate how many errors are left
    const remaining = updated.filter(r => r.hasError).length;
    if (remaining === 0) {
      setCleanedCount(4); // 4 errors total
    }
  };

  const proceedToAnalysis = () => {
    setStep(4);
  };

  // Calculations for step 4
  const subjectStats = useMemo(() => {
    const counts = {};
    data.forEach((row) => {
      counts[row.subject] = (counts[row.subject] || 0) + 1;
    });
    return counts;
  }, [data]);

  const averageScreenTime = useMemo(() => {
    let sum = 0;
    data.forEach((row) => {
      const val = parseFloat(row.screenTime);
      if (!isNaN(val)) sum += val;
    });
    return (sum / data.length).toFixed(1);
  }, [data]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {step === 1 && (
        <div className={styles.panel}>
          <h2>Step 1: Design the Survey Questions</h2>
          <p>Before collecting data, we must define structured questions so that our classmates give standard inputs.</p>
          <div className={styles.surveyDesigner}>
            <div className={styles.questionCard}>
              <h3>Question 1: What is your favorite subject?</h3>
              <p className={styles.optionType}>Type: Multiple Choice</p>
              <div className={styles.optionsList}>
                <span>📚 Math</span>
                <span>🔬 Science</span>
                <span>📖 English</span>
                <span>⏳ History</span>
              </div>
            </div>
            <div className={styles.questionCard}>
              <h3>Question 2: How many hours of screen time do you use daily?</h3>
              <p className={styles.optionType}>Type: Number Input (0 - 24)</p>
            </div>
          </div>
          <button className={styles.btnPrimary} onClick={startSurvey}>
            🚀 Start Survey Data Collection
          </button>
        </div>
      )}

      {step === 2 && (
        <div className={styles.panel}>
          <h2>Step 2: Collect Classmate Responses</h2>
          <p>Click below to gather survey results. Look carefully: some classmates might enter incorrect, misspelled, or blank data!</p>
          <div className={styles.tableWrapper}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Classmate</th>
                  <th>Favorite Subject</th>
                  <th>Screen Time (Hours)</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id}>
                    <td>👤 {row.name}</td>
                    <td>{row.subject}</td>
                    <td>{row.screenTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.actionRow}>
            <button className={styles.btnPrimary} onClick={proceedToCleaning}>
              🧹 Proceed to Data Cleaning
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={styles.panel}>
          <h2>Step 3: Clean the Data</h2>
          <p>
            Find rows that contain errors (like typos, negative numbers, or text where numbers should be).
            Click <strong>Edit Row</strong>, correct the errors, and save!
          </p>

          <div className={styles.tableWrapper}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Classmate</th>
                  <th>Favorite Subject</th>
                  <th>Screen Time (Hours)</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id} className={row.hasError ? styles.rowError : styles.rowClean}>
                    <td>👤 {row.name}</td>
                    <td>
                      {editingRow === row.id ? (
                        <select value={editSubject} onChange={(e) => setEditSubject(e.target.value)} className={styles.select}>
                          {CORRECT_SUBJECTS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                          <option value="Scyence">Scyence</option>
                        </select>
                      ) : (
                        row.subject
                      )}
                    </td>
                    <td>
                      {editingRow === row.id ? (
                        <input
                          type="text"
                          value={editScreenTime}
                          onChange={(e) => setEditScreenTime(e.target.value)}
                          className={styles.input}
                          placeholder="e.g. 5"
                        />
                      ) : (
                        row.screenTime
                      )}
                    </td>
                    <td>
                      {row.hasError ? (
                        <span className={styles.badgeError}>❌ Errors Found</span>
                      ) : (
                        <span className={styles.badgeClean}>✅ Clean</span>
                      )}
                    </td>
                    <td>
                      {editingRow === row.id ? (
                        <button className={styles.btnSave} onClick={() => saveRow(row.id)}>
                          💾 Save
                        </button>
                      ) : (
                        <button className={styles.btnEdit} onClick={() => handleEditRow(row)}>
                          ✏️ Edit Row
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.actionRow}>
            {data.filter(r => r.hasError).length === 0 ? (
              <button className={styles.btnPrimary} onClick={proceedToAnalysis}>
                📈 Analyze Clean Data
              </button>
            ) : (
              <p className={styles.warningText}>⚠️ Please clean all errors to proceed to analysis.</p>
            )}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className={styles.panel}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>📈📊</div>
            <h2>Step 4: Clean Data Analysis</h2>
            <p>Your data is perfectly cleaned! Let's calculate stats from the structured results.</p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>Average Screen Time</h3>
              <p className={styles.statValue}>{averageScreenTime} hours</p>
            </div>
            <div className={styles.statCard}>
              <h3>Favorite Subject Distribution</h3>
              <div className={styles.chart}>
                {Object.entries(subjectStats).map(([subj, count]) => (
                  <div key={subj} className={styles.chartBarRow}>
                    <span className={styles.barLabel}>{subj}</span>
                    <div className={styles.barWrapper}>
                      <div className={styles.bar} style={{ width: `${(count / data.length) * 100}%` }} />
                    </div>
                    <span className={styles.barValue}>{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button className={styles.btnReset} onClick={() => { setStep(1); setData(MOCK_RAW_DATA); }}>
            Restart Activity 🔄
          </button>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            Data is rarely clean. **Data Cleaning** is the process of detecting and correcting corrupt or inaccurate records from a recordset, table, or database.
            Common errors include typos, missing values, duplicate entries, and values that are out of bounds. Clean data is crucial for accurate machine learning models and reports!
          </p>
        </div>
      </footer>
    </div>
  );
}

// Simple inline useMemo polyfill
function useMemo(factory, deps) {
  return React.useMemo(factory, deps);
}
