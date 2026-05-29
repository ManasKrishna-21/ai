import React, { useState, useEffect, useRef } from 'react';
import config from './Activity6.config.json';
import styles from './Activity6.module.css';

const BLOCKS = [
  { id: 'flag', text: 'when 🟩 clicked', type: 'hat', color: '#ffbf00' },
  { id: 'forever', text: 'forever', type: 'control', color: '#ffab19' },
  { id: 'clone', text: 'create clone of [myself]', type: 'control', color: '#ffab19' },
  { id: 'wait', text: 'wait 1 secs', type: 'control', color: '#ffab19' },
  { id: 'start_clone', text: 'when I start as a clone', type: 'hat', color: '#ffab19' },
  { id: 'add_list', text: 'add (x position) to [AppleX]', type: 'list', color: '#ff6680' },
  { id: 'delete_clone', text: 'delete this clone', type: 'control', color: '#ffab19' }
];

export default function Activity6() {
  const [placedBlocks, setPlacedBlocks] = useState([]); // Array of block ids
  const [running, setRunning] = useState(false);
  const [apples, setApples] = useState([]); // Array of { id, x, y }
  const [appleXList, setAppleXList] = useState([]); // Mock Scratch List
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const nextAppleId = useRef(0);
  const gameInterval = useRef(null);

  const addBlock = (id) => {
    if (placedBlocks.includes(id)) return;
    setPlacedBlocks([...placedBlocks, id]);
  };

  const removeBlock = (id) => {
    setPlacedBlocks(placedBlocks.filter(b => b !== id));
  };

  const handleRun = () => {
    // Validate blocks
    // We expect: flag -> forever -> clone -> wait
    // And start_clone -> add_list -> delete_clone
    const hasSpawningScript = placedBlocks.includes('flag') && placedBlocks.includes('forever') && placedBlocks.includes('clone');
    const hasCloneScript = placedBlocks.includes('start_clone') && placedBlocks.includes('add_list');

    if (!hasSpawningScript) {
      setFeedback('⚠️ You need a script starting with "when 🟩 clicked", a "forever" loop, and "create clone" to spawn items!');
      return;
    }

    if (!hasCloneScript) {
      setFeedback('⚠️ Clones are spawning but you aren\'t tracking them! Add "when I start as a clone" and "add (x position) to [AppleX]".');
      return;
    }

    setRunning(true);
    setFeedback('🟩 Running Scratch program! Clones are spawning and reporting positions...');
  };

  const handleStop = () => {
    setRunning(false);
    setApples([]);
    setAppleXList([]);
    setFeedback('🟥 Stopped program.');
  };

  useEffect(() => {
    if (running) {
      gameInterval.current = setInterval(() => {
        // Spawn apple clone
        const newAppleX = Math.floor(Math.random() * 260) + 20; // 20 to 280
        const appleId = nextAppleId.current++;
        
        // Add to coordinates list
        setAppleXList(prev => [...prev, newAppleX]);
        
        setApples(prev => [...prev, { id: appleId, x: newAppleX, y: 0 }]);

        // Move apples down
        const moveInterval = setInterval(() => {
          setApples(prev => {
            const next = prev.map(a => {
              if (a.y >= 180) {
                // Remove from list when deleted
                setAppleXList(list => list.filter((_, idx) => idx !== 0));
                return null;
              }
              return { ...a, y: a.y + 20 };
            }).filter(Boolean);
            return next;
          });
        }, 300);

        // Keep score going
        setScore(s => {
          const nextScore = s + 1;
          if (nextScore >= 10) {
            setCompleted(true);
            setRunning(false);
            setFeedback('🎉 Great job! You successfully used cloning and list structures to track objects in real time!');
          }
          return nextScore;
        });

        return () => clearInterval(moveInterval);

      }, 1000);
    } else {
      clearInterval(gameInterval.current);
    }

    return () => clearInterval(gameInterval.current);
  }, [running]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎮 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Blocks Toolbox */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🧰 Scratch Block Palette</h2>
          <p className={styles.panelSubtitle}>Click blocks to assemble your script in the editor workspace.</p>
          <div className={styles.toolbox}>
            {BLOCKS.map(block => (
              <button
                key={block.id}
                style={{ backgroundColor: block.color }}
                className={styles.blockBtn}
                disabled={placedBlocks.includes(block.id)}
                onClick={() => addBlock(block.id)}
              >
                {block.text}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Script Workspace */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>💻 Script Workspace</h2>
          <p className={styles.panelSubtitle}>Your Scratch block program assembly.</p>
          
          <div className={styles.workspace}>
            {placedBlocks.length === 0 ? (
              <div className={styles.emptyWorkspace}>Workspace empty. Add blocks from the toolbox.</div>
            ) : (
              placedBlocks.map((blockId, index) => {
                const block = BLOCKS.find(b => b.id === blockId);
                return (
                  <div key={blockId} style={{ backgroundColor: block.color }} className={styles.placedBlock}>
                    <span>{block.text}</span>
                    <button className={styles.btnRemoveBlock} onClick={() => removeBlock(blockId)}>×</button>
                  </div>
                );
              })
            )}
          </div>

          <div className={styles.actions}>
            {!running ? (
              <button className={styles.btnRun} onClick={handleRun}>
                🟩 Run Program
              </button>
            ) : (
              <button className={styles.btnStop} onClick={handleStop}>
                🟥 Stop Program
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Scratch Stage & List Console */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎬 Scratch Stage</h2>
          <p className={styles.panelSubtitle}>See your clones render and populate the list coordinates.</p>

          <div className={styles.stage}>
            {apples.map(apple => (
              <div
                key={apple.id}
                className={styles.appleClone}
                style={{ left: apple.x, top: apple.y }}
              >
                🍎
              </div>
            ))}
            <div className={styles.stageOverlay}>
              <span>Score: {score}</span>
            </div>
          </div>

          <div className={styles.listPanel}>
            <h3>📋 List variable: <code>AppleX</code></h3>
            <div className={styles.listContainer}>
              {appleXList.length === 0 ? (
                <span className={styles.listEmpty}>(Empty List)</span>
              ) : (
                appleXList.map((val, idx) => (
                  <div key={idx} className={styles.listItem}>
                    <span className={styles.listIndex}>{idx + 1}</span>
                    <span className={styles.listVal}>{val} px</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div className={styles.celebrationOverlay}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>🐱🚀</div>
            <h2>Scratch Programmer!</h2>
            <p>You used lists and cloning blocks to create and track multiple moving clones simultaneously.</p>
            <button className={styles.btnReset} onClick={() => { setCompleted(false); setScore(0); setPlacedBlocks([]); handleStop(); }}>
              Restart 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            In Scratch, **cloning** allows a sprite to make duplicate copies of itself while the project is running.
            Because each clone exists dynamically, we use **Lists** (arrays) to keep track of their details, such as their coordinates on the screen.
          </p>
        </div>
      </footer>
    </div>
  );
}
