import React, { useState, useCallback } from 'react';
import config from './Activity1.config.json';
import styles from './Activity1.module.css';

const QUESTIONS = [
  { id: 'q1', text: 'Does it fly?', emoji: '🦅' },
  { id: 'q2', text: 'Is it warm-blooded?', emoji: '🌡️' },
  { id: 'q3', text: 'Does it live in water?', emoji: '🌊' },
  { id: 'q4', text: 'Does it have fur?', emoji: '🧸' },
  { id: 'q5', text: 'Does it lay eggs?', emoji: '🥚' },
  { id: 'q6', text: 'Is it a pet?', emoji: '🏠' },
];

const ANIMALS = [
  { id: 'eagle', name: 'Eagle', emoji: '🦅', traits: { fly: true, warmBlooded: true, water: false, fur: false, eggs: true, pet: false } },
  { id: 'dog', name: 'Dog', emoji: '🐕', traits: { fly: false, warmBlooded: true, water: false, fur: true, eggs: false, pet: true } },
  { id: 'fish', name: 'Fish', emoji: '🐟', traits: { fly: false, warmBlooded: false, water: true, fur: false, eggs: true, pet: false } },
  { id: 'cat', name: 'Cat', emoji: '🐈', traits: { fly: false, warmBlooded: true, water: false, fur: true, eggs: false, pet: true } },
  { id: 'penguin', name: 'Penguin', emoji: '🐧', traits: { fly: false, warmBlooded: true, water: true, fur: false, eggs: true, pet: false } },
  { id: 'snake', name: 'Snake', emoji: '🐍', traits: { fly: false, warmBlooded: false, water: false, fur: false, eggs: true, pet: false } },
  { id: 'bat', name: 'Bat', emoji: '🦇', traits: { fly: true, warmBlooded: true, water: false, fur: true, eggs: false, pet: false } },
  { id: 'frog', name: 'Frog', emoji: '🐸', traits: { fly: false, warmBlooded: false, water: true, fur: false, eggs: true, pet: false } },
];

const TRAIT_MAP = {
  'q1': 'fly', 'q2': 'warmBlooded', 'q3': 'water',
  'q4': 'fur', 'q5': 'eggs', 'q6': 'pet',
};

const createNode = (id, type, questionId, label) => ({
  id, type, questionId, label, yes: null, no: null,
});

let nodeCounter = 0;
const nextId = () => `node_${++nodeCounter}`;

function Activity1() {
  const [tree, setTree] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [testAnimal, setTestAnimal] = useState(null);
  const [testPath, setTestPath] = useState([]);
  const [testResult, setTestResult] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const addQuestionToTree = useCallback((questionId) => {
    const question = QUESTIONS.find(q => q.id === questionId);
    if (!question) return;

    const newNode = createNode(nextId(), 'question', questionId, question.text);

    if (!tree) {
      setTree(newNode);
      return;
    }

    if (selectedSlot) {
      setTree(prev => {
        const updated = JSON.parse(JSON.stringify(prev));
        const addToNode = (node) => {
          if (!node) return false;
          if (node.id === selectedSlot.nodeId) {
            if (selectedSlot.branch === 'yes') node.yes = newNode;
            else node.no = newNode;
            return true;
          }
          return addToNode(node.yes) || addToNode(node.no);
        };
        addToNode(updated);
        return updated;
      });
      setSelectedSlot(null);
    }
  }, [tree, selectedSlot]);

  const addLeafToTree = useCallback((animalName) => {
    if (!selectedSlot) return;
    const leafNode = createNode(nextId(), 'leaf', null, animalName);
    setTree(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      const addToNode = (node) => {
        if (!node) return false;
        if (node.id === selectedSlot.nodeId) {
          if (selectedSlot.branch === 'yes') node.yes = leafNode;
          else node.no = leafNode;
          return true;
        }
        return addToNode(node.yes) || addToNode(node.no);
      };
      addToNode(updated);
      return updated;
    });
    setSelectedSlot(null);
  }, [selectedSlot]);

  const deleteNode = useCallback((nodeId) => {
    if (tree && tree.id === nodeId) {
      setTree(null);
      return;
    }
    setTree(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      const removeFromNode = (node) => {
        if (!node) return;
        if (node.yes && node.yes.id === nodeId) { node.yes = null; return; }
        if (node.no && node.no.id === nodeId) { node.no = null; return; }
        removeFromNode(node.yes);
        removeFromNode(node.no);
      };
      removeFromNode(updated);
      return updated;
    });
  }, [tree]);

  const testAnimalOnTree = useCallback((animal) => {
    setTestAnimal(animal);
    if (!tree) {
      setTestResult({ success: false, message: 'Build a tree first!' });
      return;
    }
    const path = [];
    let current = tree;
    while (current && current.type === 'question') {
      const traitKey = TRAIT_MAP[current.questionId];
      const answer = animal.traits[traitKey];
      path.push({ question: current.label, answer: answer ? 'Yes' : 'No' });
      current = answer ? current.yes : current.no;
    }
    if (current && current.type === 'leaf') {
      const match = current.label.toLowerCase() === animal.name.toLowerCase();
      path.push({ result: current.label, correct: match });
      setTestResult({
        success: match,
        message: match
          ? `✅ Correct! The tree classified ${animal.name} correctly!`
          : `❌ The tree said "${current.label}" but it's a ${animal.name}. Try adjusting your tree!`
      });
      if (match) setScore(s => s + 1);
    } else {
      setTestResult({ success: false, message: `⚠️ The tree path ended without a classification. Add more nodes!` });
    }
    setTestPath(path);
  }, [tree]);

  const countNodes = useCallback((node) => {
    if (!node) return 0;
    return 1 + countNodes(node.yes) + countNodes(node.no);
  }, []);

  const countLeaves = useCallback((node) => {
    if (!node) return 0;
    if (node.type === 'leaf') return 1;
    return countLeaves(node.yes) + countLeaves(node.no);
  }, []);

  const getDepth = useCallback((node) => {
    if (!node) return 0;
    return 1 + Math.max(getDepth(node.yes), getDepth(node.no));
  }, []);

  const renderTreeNode = (node, depth = 0) => {
    if (!node) return null;

    if (node.type === 'leaf') {
      return (
        <div className={styles.treeNode}>
          <div className={`${styles.nodeContent} ${styles.nodeLeaf}`}>
            <button className={styles.deleteBtn} onClick={() => deleteNode(node.id)}>×</button>
            🏷️ {node.label}
          </div>
        </div>
      );
    }

    return (
      <div className={styles.treeNode}>
        <div className={`${styles.nodeContent} ${depth === 0 ? styles.nodeRoot : ''}`}>
          <button className={styles.deleteBtn} onClick={() => deleteNode(node.id)}>×</button>
          ❓ {node.label}
        </div>
        <div className={styles.branchContainer}>
          <div className={styles.branch}>
            <div className={styles.connector} />
            <span className={`${styles.branchLabel} ${styles.branchYes}`}>✅ Yes</span>
            <div className={styles.connector} />
            {node.yes ? renderTreeNode(node.yes, depth + 1) : (
              <div
                className={`${styles.dropZone} ${selectedSlot?.nodeId === node.id && selectedSlot?.branch === 'yes' ? styles.dropZoneActive : ''}`}
                onClick={() => setSelectedSlot({ nodeId: node.id, branch: 'yes' })}
              >
                + Add node
              </div>
            )}
          </div>
          <div className={styles.branch}>
            <div className={styles.connector} />
            <span className={`${styles.branchLabel} ${styles.branchNo}`}>❌ No</span>
            <div className={styles.connector} />
            {node.no ? renderTreeNode(node.no, depth + 1) : (
              <div
                className={`${styles.dropZone} ${selectedSlot?.nodeId === node.id && selectedSlot?.branch === 'no' ? styles.dropZoneActive : ''}`}
                onClick={() => setSelectedSlot({ nodeId: node.id, branch: 'no' })}
              >
                + Add node
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.activityContainer}>
      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🌳🏆</div>
            <h2 className={styles.celebrationTitle}>Tree Master!</h2>
            <p className={styles.celebrationText}>
              You correctly classified {score} animals with your decision tree!
            </p>
            <button className={styles.celebrationBtn} onClick={() => { setCompleted(false); setScore(0); }}>
              Build Another! 🔄
            </button>
          </div>
        </div>
      )}

      <header className={styles.activityHeader}>
        <div className={styles.headerBadge}>🌳 Activity {config.activityNumber}</div>
        <h1 className={styles.activityTitle}>{config.title}</h1>
        <p className={styles.activityObjective}>{config.objective}</p>
        <div className={styles.headerMeta}>
          <span className={styles.metaChip}>⏱️ {config.duration}</span>
          <span className={styles.metaChip}>🧩 {config.category}</span>
          <span className={styles.metaChip}>⭐ {config.difficulty}</span>
        </div>
      </header>

      <div className={styles.statsBar}>
        <div className={styles.statItem}>Nodes: <span className={styles.statValue}>{countNodes(tree)}</span></div>
        <div className={styles.statItem}>Leaves: <span className={styles.statValue}>{countLeaves(tree)}</span></div>
        <div className={styles.statItem}>Depth: <span className={styles.statValue}>{getDepth(tree)}</span></div>
        <div className={styles.statItem}>Score: <span className={styles.statValue}>{score}/{ANIMALS.length}</span></div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.toolbox}>
          <h3 className={styles.toolboxTitle}>🧰 Toolbox</h3>
          <p className={styles.toolboxSubtitle}>
            {selectedSlot ? '👆 Click a question or animal to add it' : '👈 Click a "+" slot on the tree first'}
          </p>

          <p className={styles.sectionLabel}>❓ Question Nodes</p>
          <div className={styles.questionNodes}>
            {QUESTIONS.map(q => (
              <button
                key={q.id}
                className={styles.questionNode}
                onClick={() => addQuestionToTree(q.id)}
              >
                {q.emoji} {q.text}
              </button>
            ))}
          </div>

          <p className={styles.sectionLabel}>🏷️ Animal Leaf Labels</p>
          <div className={styles.animalCards}>
            {ANIMALS.map(a => (
              <button
                key={a.id}
                className={styles.animalCard}
                onClick={() => addLeafToTree(a.name)}
              >
                {a.emoji} {a.name}
              </button>
            ))}
          </div>

          <div className={styles.toolbar}>
            <button className={`${styles.toolbarBtn} ${styles.btnDanger}`} onClick={() => { setTree(null); nodeCounter = 0; setSelectedSlot(null); }}>
              🗑️ Clear Tree
            </button>
          </div>

          <div className={styles.hintsSection}>
            <button className={styles.hintsToggle} onClick={() => setShowHints(!showHints)}>
              💡 {showHints ? 'Hide Hints' : 'Need Help?'}
            </button>
            {showHints && (
              <div className={styles.hintsList}>
                {config.hints.map((h, i) => (
                  <div key={i} className={styles.hintCard}>💡 {h}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={styles.treeCanvas}>
          <h3 className={styles.treeCanvasTitle}>🌳 Your Decision Tree</h3>
          <p className={styles.treeCanvasSubtitle}>
            {!tree ? 'Click a question from the toolbox to set the root node' : 'Click "+" slots then pick questions or animal labels'}
          </p>
          <div className={styles.treeArea}>
            {tree ? renderTreeNode(tree) : (
              <div className={styles.dropZone} onClick={() => setSelectedSlot(null)} style={{ minHeight: 100, minWidth: 200 }}>
                🌱 Click a question to start your tree
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.testSection}>
        <h3 className={styles.testTitle}>🧪 Test Your Tree</h3>
        <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: '#64748b' }}>
          Select an animal to run it through your decision tree:
        </p>
        <div className={styles.testAnimalRow}>
          {ANIMALS.map(a => (
            <button
              key={a.id}
              className={`${styles.testAnimal} ${testAnimal?.id === a.id ? styles.testAnimalSelected : ''}`}
              onClick={() => testAnimalOnTree(a)}
            >
              {a.emoji} {a.name}
            </button>
          ))}
        </div>
        {testResult && (
          <div className={`${styles.testResult} ${testResult.success ? styles.testCorrect : styles.testWrong}`}>
            {testResult.message}
            {testPath.length > 0 && (
              <div style={{ marginTop: 8, fontSize: '0.85rem' }}>
                Path: {testPath.map((p, i) =>
                  p.result ? `→ 🏷️ ${p.result}` : `${p.question} → ${p.answer}`
                ).join(' | ')}
              </div>
            )}
          </div>
        )}
        {score >= 5 && !completed && (
          <button className={`${styles.toolbarBtn} ${styles.btnPrimary}`} style={{ marginTop: 12 }} onClick={() => setCompleted(true)}>
            🎉 Complete Activity!
          </button>
        )}
      </div>

      <div className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div className={styles.conceptContent}>
          <h3 className={styles.conceptTitle}>Concept: {config.programmingConcept}</h3>
          <p className={styles.conceptDescription}>
            A <strong>decision tree</strong> is a tool used in AI and machine learning to classify data by asking a series of yes/no questions.
            Each question splits the data into smaller groups until we reach a classification. Decision trees are used in medicine, spam detection, and recommendation systems!
          </p>
          <div className={styles.conceptTags}>
            <span className={styles.conceptTag}>Classification</span>
            <span className={styles.conceptTag}>Decision Trees</span>
            <span className={styles.conceptTag}>Machine Learning</span>
            <span className={styles.conceptTag}>AI</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Activity1;
