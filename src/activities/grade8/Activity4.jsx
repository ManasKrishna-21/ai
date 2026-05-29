import React, { useState } from 'react';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

const LANDMARKS = [
  { id: 'left_eye', name: 'Left Eye', nodeKey: 'nodeA' },
  { id: 'right_eye', name: 'Right Eye', nodeKey: 'nodeB' },
  { id: 'nose_tip', name: 'Nose Tip', nodeKey: 'nodeC' },
  { id: 'mouth', name: 'Mouth Center', nodeKey: 'nodeD' }
];

export default function Activity4() {
  const [selectedLabel, setSelectedLabel] = useState(null); // 'left_eye' | 'right_eye' etc
  const [assignments, setAssignments] = useState({}); // { nodeKey: labelId }
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const assignNode = (nodeKey) => {
    if (!selectedLabel) {
      setFeedback('⚠️ Please select a Landmark label card first, then click the correct circle on the face!');
      return;
    }

    // Check if label already assigned elsewhere, clear it
    const newAssignments = { ...assignments };
    Object.keys(newAssignments).forEach(key => {
      if (newAssignments[key] === selectedLabel) {
        delete newAssignments[key];
      }
    });

    newAssignments[nodeKey] = selectedLabel;
    setAssignments(newAssignments);
    setSelectedLabel(null);
    setFeedback('');
  };

  const verifyMesh = () => {
    const isAllAssigned = LANDMARKS.every(item => assignments[item.nodeKey] === item.id);

    if (isAllAssigned) {
      setFeedback('🎉 Fantastic! You completed the Face Mesh. Computer vision models use exactly these spatial coordinates to overlay Snapchat filters, detect smiles, or track gaze directions!');
      setCompleted(true);
    } else {
      setFeedback('❌ Some landmark nodes are misaligned. Make sure you map the Left/Right Eye (from the face perspective), Nose, and Mouth correctly!');
      setCompleted(false);
    }
  };

  const resetActivity = () => {
    setAssignments({});
    setSelectedLabel(null);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>👁️ Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left: Portrait Mesh */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>👤 Facial Coordinate Space</h2>
          <p className={styles.panelSubtitle}>Click a label card on the right, then click the corresponding highlighted dot on the face:</p>

          <div className={styles.portraitContainer}>
            <svg viewBox="0 0 300 300" className={styles.svgPortrait}>
              {/* Head Outline */}
              <circle cx="150" cy="150" r="110" fill="rgba(255,255,255,0.02)" stroke="var(--border-color)" strokeWidth="2.5" />
              {/* Hair sketch */}
              <path d="M 50,90 Q 150,20 250,90" fill="none" stroke="var(--border-color)" strokeWidth="2" strokeDasharray="3 3" />
              
              {/* Left Eye visual */}
              <circle cx="100" cy="110" r="14" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
              <circle cx="100" cy="110" r="5" fill="var(--text-secondary)" />
              {/* Right Eye visual */}
              <circle cx="200" cy="110" r="14" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
              <circle cx="200" cy="110" r="5" fill="var(--text-secondary)" />

              {/* Nose visual */}
              <polygon points="150,130 142,160 158,160" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />

              {/* Mouth visual */}
              <path d="M 110,195 Q 150,225 190,195" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />

              {/* Landmark Nodes (Hotspots) */}
              {[
                { key: 'nodeA', cx: 100, cy: 110, name: 'Left Eye Point' },
                { key: 'nodeB', cx: 200, cy: 110, name: 'Right Eye Point' },
                { key: 'nodeC', cx: 150, cy: 150, name: 'Nose Point' },
                { key: 'nodeD', cx: 150, cy: 205, name: 'Mouth Point' }
              ].map(node => {
                const assignedId = assignments[node.key];
                const labelObj = LANDMARKS.find(l => l.id === assignedId);

                return (
                  <g key={node.key} className={styles.hotspotGroup} onClick={() => assignNode(node.key)}>
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="16"
                      className={styles.hotspotOuter}
                    />
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="8"
                      className={`${styles.hotspotInner} ${assignedId ? styles.hotspotAssigned : ''}`}
                    />
                    {labelObj && (
                      <g>
                        <rect
                          x={node.cx - 35}
                          y={node.cy - 30}
                          width="70"
                          height="16"
                          rx="4"
                          fill="#3b82f6"
                        />
                        <text
                          x={node.cx}
                          y={node.cy - 19}
                          fill="white"
                          fontSize="9"
                          fontWeight="bold"
                          textAnchor="middle"
                        >
                          {labelObj.name}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Labels Shelf & verification */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🏷️ Landmark Shelf</h2>
          <p className={styles.panelSubtitle}>Select a landmark below, then map it to the face mesh coordinates:</p>

          <div className={styles.labelsShelf}>
            {LANDMARKS.map(item => {
              // Check if already assigned
              const nodeAssigned = Object.keys(assignments).find(key => assignments[key] === item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedLabel(item.id)}
                  className={`${styles.labelBtn} ${selectedLabel === item.id ? styles.labelBtnActive : ''} ${nodeAssigned ? styles.labelBtnPlaced : ''}`}
                  disabled={completed}
                >
                  {item.name}
                  {nodeAssigned && <span className={styles.placedBadge}>Placed 📍</span>}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyMesh}>
                🛡️ Verify Landmark Mesh
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Mesh Puzzle 🔄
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
            **Facial Landmark Detection** is a subfield of computer vision.
            Instead of checking every pixel, algorithms use neural networks to quickly predict the $(x, y)$ coordinate positions of specific keypoints (mesh nodes) around the eyebrows, eyes, nose, mouth, and jawline.
            By connecting these nodes, models form a 3D mesh that scales and warps filters perfectly onto your moving face!
          </p>
        </div>
      </footer>
    </div>
  );
}
