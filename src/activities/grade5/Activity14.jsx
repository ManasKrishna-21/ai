import React, { useState } from 'react';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

const SCRAMBLED_PACKETS = [
  { id: 3, seq: 3, payload: 'AI!', path: 'Router C (Fast)', status: 'arrived' },
  { id: 1, seq: 1, payload: 'HELLO', path: 'Router A (Medium)', status: 'arrived' },
  { id: 2, seq: 2, payload: '_WORLD_', path: 'Router B (Slow)', status: 'arrived' }
];

export default function Activity14() {
  const [step, setStep] = useState(1); // 1: Intro/Split, 2: Transmission, 3: Reassembly, 4: Done
  const [packets, setPackets] = useState(SCRAMBLED_PACKETS);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const startTransmission = () => {
    setStep(2);
    setFeedback('📡 Transmitting packets across different routes...');
    setTimeout(() => {
      setStep(3);
      setFeedback('⚠️ Packets arrived out of order! Swap them to reassemble the message.');
    }, 3000);
  };

  const swapPackets = (idx1, idx2) => {
    const next = [...packets];
    const temp = next[idx1];
    next[idx1] = next[idx2];
    next[idx2] = temp;
    setPackets(next);

    // Verify ordering
    const isSorted = next.every((p, idx) => p.seq === idx + 1);
    if (isSorted) {
      setFeedback('🎉 Success! Packets are reassembled in the correct order.');
      setCompleted(true);
    } else {
      setFeedback('Keep swapping to get the sequence numbers: 1, 2, 3!');
    }
  };

  const getFullMessage = () => {
    return packets.map(p => p.payload).join('');
  };

  const resetActivity = () => {
    setStep(1);
    setPackets(SCRAMBLED_PACKETS);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>📡 Grade 5 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      {step === 1 && (
        <div className={styles.panel}>
          <h2>Step 1: Break Down the Message</h2>
          <p>
            When we send large files (like photos or text) over the internet, we split them into small chunks called <strong>packets</strong>.
          </p>
          <div className={styles.messageBox}>
            <span>Original message to send:</span>
            <strong className={styles.origMsg}>HELLO_WORLD_AI!</strong>
          </div>
          <div className={styles.packetsGrid}>
            <div className={styles.packetCard}>
              <span className={styles.seqLabel}>Header: Seq 1</span>
              <span className={styles.payload}>"HELLO"</span>
            </div>
            <div className={styles.packetCard}>
              <span className={styles.seqLabel}>Header: Seq 2</span>
              <span className={styles.payload}>"_WORLD_"</span>
            </div>
            <div className={styles.packetCard}>
              <span className={styles.seqLabel}>Header: Seq 3</span>
              <span className={styles.payload}>"AI!"</span>
            </div>
          </div>
          <button className={styles.btnPrimary} onClick={startTransmission}>
            🚀 Transmit Packets
          </button>
        </div>
      )}

      {step === 2 && (
        <div className={styles.panel}>
          <h2>Step 2: Packets Travelling (Routing)</h2>
          <p>Each packet finds the fastest route. Because routers have different traffic levels, packets can take different paths and arrive out of order!</p>
          
          <div className={styles.routerBox}>
            <div className={styles.routerNode}>🌐 Sender</div>
            <div className={styles.cablesWrapper}>
              <div className={styles.cableAnimFast}>Packet 3 ➡️ Router C ➡️</div>
              <div className={styles.cableAnimMed}>Packet 1 ➡️ Router A ➡️</div>
              <div className={styles.cableAnimSlow}>Packet 2 ➡️ Router B ➡️</div>
            </div>
            <div className={styles.routerNode}>🖥️ Receiver</div>
          </div>

          <div className={styles.feedbackCard}>
            <p>{feedback}</p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={styles.panel}>
          <h2>Step 3: Packet Reassembly</h2>
          <p>Click on packets to swap their order until their sequence numbers read <strong>1, 2, 3</strong>.</p>
          
          <div className={styles.reassembleArea}>
            {packets.map((p, idx) => (
              <div key={p.id} className={styles.interactivePacket}>
                <div className={styles.packetHeader}>
                  <span>Header: Seq {p.seq}</span>
                  <span className={styles.routeTag}>{p.path}</span>
                </div>
                <div className={styles.payloadBox}>"{p.payload}"</div>
                <div className={styles.swapControls}>
                  {idx > 0 && (
                    <button className={styles.btnSwap} onClick={() => swapPackets(idx, idx - 1)}>
                      ⬅️ Swap Left
                    </button>
                  )}
                  {idx < packets.length - 1 && (
                    <button className={styles.btnSwap} onClick={() => swapPackets(idx, idx + 1)}>
                      Swap Right ➡️
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.outputBox}>
            <span>Received Message Result:</span>
            <code className={styles.resultCode}>{getFullMessage()}</code>
          </div>

          {feedback && (
            <div className={styles.feedbackCard}>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <button className={styles.btnPrimary} onClick={() => setStep(4)}>
              🏁 Finalize Reassembly
            </button>
          )}
        </div>
      )}

      {step === 4 && (
        <div className={styles.panel}>
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationEmoji}>📡🎉🖥️</div>
            <h2>Packet Simulator Complete!</h2>
            <p>You successfully routed out-of-order packets and reassembled them using sequence header tags.</p>
            <p><strong>Decoded Message:</strong> <code>{getFullMessage()}</code></p>
            <button className={styles.btnReset} onClick={resetActivity}>
              Restart Simulation 🔄
            </button>
          </div>
        </div>
      )}

      <footer className={styles.conceptCard}>
        <div className={styles.conceptIcon}>🧠</div>
        <div>
          <h3>Concept: {config.programmingConcept}</h3>
          <p>
            In packet-switching networks, data is divided into **packets**.
            Each packet gets a **header** that contains its sequence number, source, and destination.
            Because routers send packets along different paths, they can arrive scrambled. The receiving computer uses the sequence headers to reassemble them back into the original message!
          </p>
        </div>
      </footer>
    </div>
  );
}
