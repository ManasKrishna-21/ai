import React, { useState } from 'react';
import config from './Activity9.config.json';
import styles from './Activity9.module.css';

const SURVEY_DATA = [
  { name: 'Scratch', count: 25, percentage: 50, color: '#3b82f6' },
  { name: 'Python', count: 15, percentage: 30, color: '#10b981' },
  { name: 'JavaScript', count: 10, percentage: 20, color: '#f59e0b' }
];

export default function Activity9() {
  const [chartType, setChartType] = useState('bar'); // 'bar' | 'pie'
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedPercentage, setSelectedPercentage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const checkAnswers = () => {
    if (selectedLanguage === 'Scratch' && selectedPercentage === '30%') {
      setFeedback('🎉 Outstanding! You read the charts correctly and completed the proportions quiz.');
      setCompleted(true);
    } else {
      setFeedback('❌ Some answers are incorrect. Review the heights of the bars or slices in the pie chart!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setChartType('bar');
    setSelectedLanguage('');
    setSelectedPercentage('');
    setFeedback('');
    setCompleted(false);
  };

  // Pie chart calculation path helpers
  let cumulativeAngle = 0;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📊 Grade 7 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Chart Visualizer */}
        <div className={styles.panel}>
          <div className={styles.visualizerHeader}>
            <h2 className={styles.panelTitle}>📈 Survey Data Visualizer</h2>
            <div className={styles.toggleGroup}>
              <button 
                onClick={() => setChartType('bar')}
                className={`${styles.toggleBtn} ${chartType === 'bar' ? styles.activeToggle : ''}`}
              >
                📊 Bar Chart
              </button>
              <button 
                onClick={() => setChartType('pie')}
                className={`${styles.toggleBtn} ${chartType === 'pie' ? styles.activeToggle : ''}`}
              >
                🍰 Pie Chart
              </button>
            </div>
          </div>

          <div className={styles.chartContainer}>
            {chartType === 'bar' ? (
              /* Bar Chart SVG */
              <svg viewBox="0 0 400 300" className={styles.svgChart}>
                {/* Axes */}
                <line x1="50" y1="250" x2="350" y2="250" stroke="var(--border-color)" strokeWidth="2" />
                <line x1="50" y1="50" x2="50" y2="250" stroke="var(--border-color)" strokeWidth="2" />

                {/* Y Axis markings */}
                {[0, 10, 20, 30].map(y => {
                  const yPos = 250 - (y * 6);
                  return (
                    <g key={y}>
                      <line x1="45" y1={yPos} x2="50" y2={yPos} stroke="var(--border-color)" />
                      <text x="25" y={yPos + 4} fill="var(--text-secondary)" fontSize="10">{y}</text>
                    </g>
                  );
                })}

                {/* Bars */}
                {SURVEY_DATA.map((item, idx) => {
                  const barWidth = 50;
                  const xPos = 80 + (idx * 90);
                  const barHeight = item.count * 6;
                  const yPos = 250 - barHeight;

                  return (
                    <g key={item.name}>
                      <rect 
                        x={xPos} 
                        y={yPos} 
                        width={barWidth} 
                        height={barHeight} 
                        fill={item.color} 
                        rx="4"
                        className={styles.barTransition}
                      />
                      <text x={xPos + 25} y={yPos - 8} fill="var(--text-primary)" fontSize="12" fontWeight="600" textAnchor="middle">{item.count}</text>
                      <text x={xPos + 25} y="270" fill="var(--text-secondary)" fontSize="11" textAnchor="middle">{item.name}</text>
                    </g>
                  );
                })}
              </svg>
            ) : (
              /* Pie Chart SVG */
              <svg viewBox="0 0 300 300" className={styles.svgChart}>
                <g transform="translate(150,150)">
                  {SURVEY_DATA.map((item) => {
                    const startAngle = cumulativeAngle;
                    const angleSize = (item.percentage / 100) * 360;
                    cumulativeAngle += angleSize;

                    // Convert polar to cartesian coordinates
                    const rad = Math.PI / 180;
                    const x1 = 100 * Math.cos(startAngle * rad);
                    const y1 = 100 * Math.sin(startAngle * rad);
                    const x2 = 100 * Math.cos((startAngle + angleSize) * rad);
                    const y2 = 100 * Math.sin((startAngle + angleSize) * rad);

                    const largeArcFlag = angleSize > 180 ? 1 : 0;
                    const pathData = `M 0 0 L ${x1} ${y1} A 100 100 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

                    // Calculate text placement
                    const textAngle = startAngle + angleSize / 2;
                    const tx = 60 * Math.cos(textAngle * rad);
                    const ty = 60 * Math.sin(textAngle * rad);

                    return (
                      <g key={item.name}>
                        <path d={pathData} fill={item.color} className={styles.pieSlice} />
                        <text x={tx} y={ty + 4} fill="white" fontSize="10" fontWeight="600" textAnchor="middle">
                          {item.percentage}%
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            )}
          </div>

          {/* Legends */}
          <div className={styles.legendsRow}>
            {SURVEY_DATA.map(item => (
              <div key={item.name} className={styles.legendItem}>
                <span className={styles.legendDot} style={{ backgroundColor: item.color }}></span>
                <span>{item.name} ({item.count} votes)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Proportions Quiz */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>❓ Visual Analysis Quiz</h2>
          <p className={styles.panelSubtitle}>Use the charts to answer the questions below:</p>

          <div className={styles.quizBlock}>
            <div className={styles.questionCard}>
              <p><strong>1. Which programming language has the highest number of votes?</strong></p>
              <div className={styles.btnOptions}>
                {['Python', 'JavaScript', 'Scratch'].map(lang => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`${styles.quizOption} ${selectedLanguage === lang ? styles.activeQuizOption : ''}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.questionCard}>
              <p><strong>2. What proportion of students chose Python as their favorite?</strong></p>
              <div className={styles.btnOptions}>
                {['20%', '30%', '50%'].map(percent => (
                  <button
                    key={percent}
                    onClick={() => setSelectedPercentage(percent)}
                    className={`${styles.quizOption} ${selectedPercentage === percent ? styles.activeQuizOption : ''}`}
                  >
                    {percent}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnSubmit} onClick={checkAnswers}>
                Submit Answers 🔍
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Play Again 🔄
              </button>
            )}
          </div>
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            **Bar Charts** are excellent for displaying absolute numbers and comparison heights of individual categories.
            **Pie Charts** excel at showing part-to-whole relationships or **percentages** of a total amount.
            Choosing the correct chart helps data scientists quickly spot imbalances or trends in their dataset features!
          </p>
        </div>
      </footer>
    </div>
  );
}
