import React, { useState } from 'react';
import config from './Activity4.config.json';
import styles from './Activity4.module.css';

// Node definitions with coordinates on a 400x300 canvas
const NODES = [
  { id: 'switch', label: 'Central Switch', emoji: '🔌', x: 200, y: 150 },
  { id: 'server', label: 'Main Server', emoji: '🗄️', x: 200, y: 40 },
  { id: 'comp_a', label: 'Laptop A', emoji: '💻', x: 60, y: 100 },
  { id: 'comp_b', label: 'Desktop B', emoji: '🖥️', x: 60, y: 220 },
  { id: 'comp_c', label: 'Tablet C', emoji: '📱', x: 340, y: 100 },
  { id: 'printer', label: 'Printer', emoji: '🖨️', x: 340, y: 220 }
];

export default function Activity4() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [connections, setConnections] = useState([]); // Array of strings like "node1-node2"
  const [activePacket, setActivePacket] = useState(null); // { path: [], step: 0 }
  const [challengeStep, setChallengeStep] = useState(1); // 1: Connect Star, 2: Test Route, 3: Completed
  const [feedback, setFeedback] = useState('');

  const handleNodeClick = (nodeId) => {
    if (!selectedNode) {
      setSelectedNode(nodeId);
      setFeedback(`Selected ${NODES.find(n => n.id === nodeId).label}. Click another node to connect them.`);
    } else {
      if (selectedNode === nodeId) {
        setSelectedNode(null);
        setFeedback('');
        return;
      }

      // Add connection
      const pair = [selectedNode, nodeId].sort().join('-');
      if (connections.includes(pair)) {
        // Disconnect
        setConnections(connections.filter(c => c !== pair));
        setFeedback(`Disconnected ${NODES.find(n => n.id === selectedNode).label} from ${NODES.find(n => n.id === nodeId).label}.`);
      } else {
        setConnections([...connections, pair]);
        setFeedback(`Connected ${NODES.find(n => n.id === selectedNode).label} to ${NODES.find(n => n.id === nodeId).label}!`);
      }
      setSelectedNode(null);
    }
  };

  const clearNetwork = () => {
    setConnections([]);
    setSelectedNode(null);
    setFeedback('');
    setActivePacket(null);
  };

  // Star network means all client/server devices must be connected to the 'switch'
  const checkStarTopology = () => {
    const requiredPairs = [
      ['comp_a', 'switch'].sort().join('-'),
      ['comp_b', 'switch'].sort().join('-'),
      ['comp_c', 'switch'].sort().join('-'),
      ['printer', 'switch'].sort().join('-'),
      ['server', 'switch'].sort().join('-')
    ];

    const hasAllStarLinks = requiredPairs.every(pair => connections.includes(pair));
    
    if (hasAllStarLinks && connections.length === 5) {
      setFeedback('🎉 Perfect Star Topology! All devices are connected directly to the Central Switch.');
      setChallengeStep(2);
    } else if (hasAllStarLinks && connections.length > 5) {
      setFeedback('⚠️ Connected, but you have extra cables. A pure Star topology connects devices ONLY to the central hub.');
    } else {
      setFeedback('❌ Not quite. Make sure Laptop A, Desktop B, Tablet C, Printer, and Server are all connected to the Central Switch.');
    }
  };

  const simulatePacket = () => {
    // Animate a packet going from comp_a -> switch -> server
    setActivePacket({
      path: [
        NODES.find(n => n.id === 'comp_a'),
        NODES.find(n => n.id === 'switch'),
        NODES.find(n => n.id === 'server')
      ],
      step: 0
    });

    setFeedback('⚡ Packet sent from Laptop A. Moving through Switch... Arrived at Main Server!');
    
    setTimeout(() => {
      setChallengeStep(3);
      setActivePacket(null);
    }, 3000);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🔌 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Side: Topology Editor */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🌐 Network Visualizer</h2>
          <p className={styles.panelSubtitle}>Click on any two nodes to connect or disconnect them with a cable.</p>

          <div className={styles.canvasContainer}>
            <svg className={styles.svgOverlay} viewBox="0 0 400 300">
              {/* Draw Cables / Edges */}
              {connections.map((conn) => {
                const [id1, id2] = conn.split('-');
                const n1 = NODES.find(n => n.id === id1);
                const n2 = NODES.find(n => n.id === id2);
                if (!n1 || !n2) return null;
                return (
                  <line
                    key={conn}
                    x1={n1.x}
                    y1={n1.y}
                    x2={n2.x}
                    y2={n2.y}
                    className={styles.cableLine}
                  />
                );
              })}

              {/* Animated Packet */}
              {activePacket && (
                <circle
                  cx={activePacket.path[0].x}
                  cy={activePacket.path[0].y}
                  r="6"
                  className={styles.packetDot}
                >
                  <animate
                    attributeName="cx"
                    values={`${activePacket.path[0].x};${activePacket.path[1].x};${activePacket.path[2].x}`}
                    dur="3s"
                    repeatCount="1"
                    fill="freeze"
                  />
                  <animate
                    attributeName="cy"
                    values={`${activePacket.path[0].y};${activePacket.path[1].y};${activePacket.path[2].y}`}
                    dur="3s"
                    repeatCount="1"
                    fill="freeze"
                  />
                </circle>
              )}
            </svg>

            {/* Render Nodes */}
            {NODES.map((node) => (
              <button
                key={node.id}
                style={{ left: node.x, top: node.y }}
                className={`${styles.nodeBtn} ${selectedNode === node.id ? styles.nodeBtnSelected : ''}`}
                onClick={() => handleNodeClick(node.id)}
              >
                <span className={styles.nodeEmoji}>{node.emoji}</span>
                <span className={styles.nodeLabel}>{node.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.actionRow}>
            <button className={styles.btnDanger} onClick={clearNetwork}>
              🗑️ Reset Network
            </button>
          </div>
        </div>

        {/* Right Side: Instructions and Rules */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📋 Active Mission</h2>
          
          {challengeStep === 1 && (
            <div className={styles.challengeBox}>
              <h3>Mission 1: Build a Star Network</h3>
              <p>
                In a **Star network**, all peripheral devices connect directly to a single central hub (the Switch).
              </p>
              <p className={styles.instructionText}>
                👉 Connect Laptop A, Desktop B, Tablet C, Printer, and Server to the <strong>Central Switch</strong>. Do not connect them to each other directly.
              </p>
              <button className={styles.btnPrimary} onClick={checkStarTopology}>
                🔌 Validate Star Network
              </button>
            </div>
          )}

          {challengeStep === 2 && (
            <div className={styles.challengeBox}>
              <h3>Mission 2: Route a Packet</h3>
              <p>
                Excellent! Your star topology is connected. Now let's test if a packet can travel from Laptop A to the Main Server through the Switch.
              </p>
              <button className={styles.btnPrimary} onClick={simulatePacket}>
                ⚡ Send Test Packet
              </button>
            </div>
          )}

          {challengeStep === 3 && (
            <div className={styles.challengeBox}>
              <h3 className={styles.successText}>🎉 Challenge Complete!</h3>
              <p>
                You successfully built a Star topology and routed data across the nodes.
              </p>
              <p>
                Notice how if the Central Switch was disconnected, no device could talk to any other device. This is the single point of failure in a star network!
              </p>
              <button className={styles.btnReset} onClick={() => { setChallengeStep(1); clearNetwork(); }}>
                Restart Challenge 🔄
              </button>
            </div>
          )}

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}
        </div>
      </div>

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            A <strong>network graph</strong> is a visual representation of how nodes (computers, servers, routers) connect to each other.
            In graph theory, devices are **nodes** (or vertices) and the communication cables are **edges**. Different ways of connecting devices are called **topologies** (like Star, Ring, Mesh, or Bus).
          </p>
        </div>
      </footer>
    </div>
  );
}
