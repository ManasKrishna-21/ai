import React, { useState } from 'react';
import config from './Activity16.config.json';
import styles from './Activity16.module.css';

const STUDENT_DATA = [
  { id: 1, name: 'Alice', age: 11, grade: 'A' },
  { id: 2, name: 'Bob', age: 9, grade: 'B' },
  { id: 3, name: 'Charlie', age: 12, grade: 'A' },
  { id: 4, name: 'David', age: 10, grade: 'C' }
];

export default function Activity16() {
  const [selectField, setSelectField] = useState('');
  const [fromField, setFromField] = useState('');
  const [whereField, setWhereField] = useState('');
  
  const [challengeStep, setChallengeStep] = useState(1); // 1: Age > 10, 2: Grade A, 3: Completed
  const [queryResults, setQueryResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [feedback, setFeedback] = useState('');

  const runQuery = () => {
    // Basic verification of selected options
    if (fromField !== 'Students') {
      setFeedback('❌ ERROR: Table does not exist. Did you select the "Students" table?');
      setShowResults(false);
      return;
    }

    let filtered = [...STUDENT_DATA];

    // Evaluate WHERE clause
    if (whereField === 'Age > 10') {
      filtered = filtered.filter(s => s.age > 10);
    } else if (whereField === "Grade == 'A'") {
      filtered = filtered.filter(s => s.grade === 'A');
    } else if (whereField === 'Age < 10') {
      filtered = filtered.filter(s => s.age < 10);
    } else {
      setFeedback('❌ ERROR: Invalid WHERE clause condition.');
      setShowResults(false);
      return;
    }

    // Evaluate SELECT projection
    const projected = filtered.map(row => {
      if (selectField === 'Name') {
        return { name: row.name };
      } else if (selectField === 'Age') {
        return { age: row.age };
      } else if (selectField === '*') {
        return row;
      }
      return null;
    }).filter(Boolean);

    setQueryResults(projected);
    setShowResults(true);

    // Validate against challenge goals
    if (challengeStep === 1) {
      if (selectField === 'Name' && whereField === 'Age > 10') {
        setFeedback('🎉 Correct! You fetched the Names of students older than 10.');
        setTimeout(() => {
          setChallengeStep(2);
          setShowResults(false);
          setSelectField('');
          setWhereField('');
          setFeedback('');
        }, 2000);
      } else {
        setFeedback('❌ Query executed but does not match challenge goal. Try to fetch the Names of students with Age > 10.');
      }
    } else if (challengeStep === 2) {
      if (selectField === '*' && whereField === "Grade == 'A'") {
        setFeedback('🎉 Correct! You fetched all fields (*) for students who got Grade A.');
        setChallengeStep(3);
      } else {
        setFeedback('❌ Query executed but does not match challenge goal. Try to fetch all columns (*) with Grade == \'A\'.');
      }
    }
  };

  const resetActivity = () => {
    setSelectField('');
    setFromField('');
    setWhereField('');
    setChallengeStep(1);
    setQueryResults([]);
    setShowResults(false);
    setFeedback('');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🗄️ Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Table & SQL Editor */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 SQL Query Builder</h2>
          <p className={styles.panelSubtitle}>Assemble the query tokens to query the Students table.</p>

          <div className={styles.sqlConsole}>
            <div className={styles.sqlLine}>
              <span className={styles.sqlKeyword}>SELECT</span>
              <select value={selectField} onChange={(e) => setSelectField(e.target.value)} className={styles.sqlSelect}>
                <option value="">(column)</option>
                <option value="Name">Name</option>
                <option value="Age">Age</option>
                <option value="*">* (All Columns)</option>
              </select>
            </div>

            <div className={styles.sqlLine}>
              <span className={styles.sqlKeyword}>FROM</span>
              <select value={fromField} onChange={(e) => setFromField(e.target.value)} className={styles.sqlSelect}>
                <option value="">(table)</option>
                <option value="Students">Students</option>
                <option value="Schools">Schools</option>
              </select>
            </div>

            <div className={styles.sqlLine}>
              <span className={styles.sqlKeyword}>WHERE</span>
              <select value={whereField} onChange={(e) => setWhereField(e.target.value)} className={styles.sqlSelect}>
                <option value="">(condition)</option>
                <option value="Age > 10">Age &gt; 10</option>
                <option value="Age < 10">Age &lt; 10</option>
                <option value="Grade == 'A'">Grade == 'A'</option>
              </select>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={runQuery}>
              ⚡ Run SQL Query
            </button>
            <button className={styles.btnReset} onClick={resetActivity}>
              Reset 🔄
            </button>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        {/* Right Side: Database view and Output Console */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🗄️ Database View</h2>
          
          {challengeStep === 1 && (
            <div className={styles.challengeBox}>
              <h3>Mission 1: Find Names of Students Older than 10</h3>
              <p>Set SELECT to <strong>Name</strong>, FROM to <strong>Students</strong>, and WHERE to <strong>Age &gt; 10</strong>.</p>
            </div>
          )}

          {challengeStep === 2 && (
            <div className={styles.challengeBox}>
              <h3>Mission 2: Find all information for Grade A students</h3>
              <p>Set SELECT to <strong>*</strong>, FROM to <strong>Students</strong>, and WHERE to <strong>Grade == 'A'</strong>.</p>
            </div>
          )}

          {challengeStep === 3 && (
            <div className={styles.challengeBox}>
              <h3 className={styles.successText}>🎉 All Database Challenges Complete!</h3>
              <p>You correctly wrote projection and filtering rules using structured SQL query logic!</p>
            </div>
          )}

          {!showResults ? (
            <div className={styles.tableWrapper}>
              <h4>Source Table: <code>Students</code></h4>
              <table className={styles.dbTable}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {STUDENT_DATA.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>👤 {s.name}</td>
                      <td>{s.age}</td>
                      <td>{s.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className={styles.tableWrapper}>
              <h4 className={styles.successText}>Query Output Console:</h4>
              <table className={styles.dbTable}>
                <thead>
                  <tr>
                    {Object.keys(queryResults[0] || {}).map(k => (
                      <th key={k}>{k.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {queryResults.map((row, idx) => (
                    <tr key={idx}>
                      {Object.values(row).map((v, i) => (
                        <td key={i}>{typeof v === 'string' ? `👤 ${v}` : v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            A **relational database** organizes data into tables consisting of columns (fields) and rows (records).
            We use **SQL** (Structured Query Language) queries like `SELECT Name FROM Students WHERE Age &gt; 10` to filter columns and rows dynamically, letting us extract exactly the information we need!
          </p>
        </div>
      </footer>
    </div>
  );
}
