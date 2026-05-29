import React, { useState, useEffect } from 'react';
import config from './Activity2.config.json';
import styles from './Activity2.module.css';

export default function Activity2() {
  const [streamType, setStreamType] = useState('temp'); // temp, humidity
  const [heatActive, setHeatActive] = useState(false);
  const [streamData, setStreamData] = useState([]);
  const [packetsCount, setPacketsCount] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Generate rolling stream data
  useEffect(() => {
    if (completed) return;
    const interval = setInterval(() => {
      setStreamData(prev => {
        // Generate new values
        let newTemp, newHum;
        if (heatActive) {
          newTemp = Math.min(60, 24 + prev.length * 1.5 + (Math.random() - 0.2) * 5);
          newHum = Math.max(15, 60 - prev.length * 2 - (Math.random() - 0.2) * 4);
        } else {
          // cool down
          const lastTemp = prev.length > 0 ? prev[prev.length - 1].temp : 22;
          const lastHum = prev.length > 0 ? prev[prev.length - 1].hum : 55;
          newTemp = Math.max(22, lastTemp - 1.2 + (Math.random() - 0.5) * 1.5);
          newHum = Math.min(75, lastHum + 1.5 + (Math.random() - 0.5) * 1.5);
        }

        const newPoint = {
          time: new Date().toLocaleTimeString().split(' ')[0],
          temp: parseFloat(newTemp.toFixed(1)),
          hum: parseFloat(newHum.toFixed(1))
        };

        const updated = [...prev, newPoint];
        if (updated.length > 10) {
          updated.shift();
        }

        setPacketsCount(c => {
          const next = c + 1;
          if (next >= 15 && !completed) {
            // Allow compilation
          }
          return next;
        });

        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [heatActive, completed]);

  const handleVerify = () => {
    if (packetsCount < 15) {
      setFeedback(`❌ Keep the stream running! Captured ${packetsCount}/15 packets. We need at least 15 packets to compile the telemetry log.`);
      return;
    }
    setFeedback('🎉 Telemetry stream verified! You compiled a full rolling log of sensor inputs. In real-world IoT networks, this raw streaming telemetry is fed into anomaly detection models to detect system malfunctions or fire warnings automatically.');
    setCompleted(true);
    setHeatActive(false);
  };

  const resetActivity = () => {
    setStreamData([]);
    setPacketsCount(0);
    setCompleted(false);
    setFeedback('');
    setHeatActive(false);
  };

  // Convert points to SVG coordinates
  const getPolylinePoints = () => {
    if (streamData.length === 0) return '';
    return streamData.map((pt, idx) => {
      const x = (idx / 9) * 360 + 20; // range 20 to 380
      let val = streamType === 'temp' ? pt.temp : pt.hum;
      // Map temp (20-60) or hum (10-80) to height Y (180 to 20)
      let percent;
      if (streamType === 'temp') {
        percent = (val - 20) / (60 - 20);
      } else {
        percent = (val - 10) / (80 - 10);
      }
      const y = 180 - percent * 140;
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🌡️ Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Time-series Graph */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📈 Rolling Telemetry Plotter</h2>
            <div className={styles.streamSelectors}>
              <button
                onClick={() => setStreamType('temp')}
                className={`${styles.selBtn} ${streamType === 'temp' ? styles.selBtnActive : ''}`}
              >
                🌡️ Temp (°C)
              </button>
              <button
                onClick={() => setStreamType('humidity')}
                className={`${styles.selBtn} ${streamType === 'humidity' ? styles.selBtnActive : ''}`}
              >
                💧 Humidity (%)
              </button>
            </div>
          </div>

          <div className={styles.graphContainer}>
            <svg viewBox="0 0 400 200" className={styles.graphSvg}>
              {/* Grid Lines */}
              <line x1="20" y1="20" x2="380" y2="20" stroke="rgba(255,255,255,0.05)" />
              <line x1="20" y1="90" x2="380" y2="90" stroke="rgba(255,255,255,0.05)" />
              <line x1="20" y1="160" x2="380" y2="160" stroke="rgba(255,255,255,0.05)" />

              {/* Rolling path */}
              {streamData.length > 1 && (
                <polyline
                  fill="none"
                  stroke={streamType === 'temp' ? '#f97316' : '#3b82f6'}
                  strokeWidth="3"
                  points={getPolylinePoints()}
                />
              )}

              {/* Data points */}
              {streamData.map((pt, idx) => {
                const x = (idx / 9) * 360 + 20;
                let val = streamType === 'temp' ? pt.temp : pt.hum;
                let percent;
                if (streamType === 'temp') {
                  percent = (val - 20) / (60 - 20);
                } else {
                  percent = (val - 10) / (80 - 10);
                }
                const y = 180 - percent * 140;
                return (
                  <g key={idx}>
                    <circle cx={x} cy={y} r="4" fill={streamType === 'temp' ? '#f97316' : '#3b82f6'} />
                    {idx === streamData.length - 1 && (
                      <text x={x - 10} y={y - 12} fill="#fff" fontSize="10" fontWeight="bold">
                        {val}{streamType === 'temp' ? '°C' : '%'}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className={styles.sensorControls}>
            <button
              onClick={() => setHeatActive(!heatActive)}
              className={`${styles.heatBtn} ${heatActive ? styles.heatBtnActive : ''}`}
              disabled={completed}
            >
              {heatActive ? '🔥 Turn Off Heat Source' : '🔥 Add Heat Source'}
            </button>
          </div>
        </div>

        {/* Right Panel: Packet logs and compile action */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📂 Live Telemetry Console</h2>
          <p className={styles.panelSubtitle}>Collect packet telemetry headers before exporting log tables:</p>

          <div className={styles.packetCounterBox}>
            <div className={styles.packetBar}>
              <div
                className={styles.packetProgress}
                style={{ width: `${Math.min(100, (packetsCount / 15) * 100)}%` }}
              />
            </div>
            <div className={styles.counterText}>
              <span>Packets Compiled:</span>
              <strong>{packetsCount} / 15</strong>
            </div>
          </div>

          <table className={styles.logTable}>
            <thead>
              <tr>
                <th>Packet Time</th>
                <th>Temp Value</th>
                <th>Humidity Value</th>
              </tr>
            </thead>
            <tbody>
              {streamData.slice().reverse().slice(0, 4).map((pt, idx) => (
                <tr key={idx}>
                  <td><code>{pt.time}</code></td>
                  <td style={{ color: '#f97316' }}>{pt.temp}°C</td>
                  <td style={{ color: '#3b82f6' }}>{pt.hum}%</td>
                </tr>
              ))}
              {streamData.length === 0 && (
                <tr>
                  <td colSpan="3" className={styles.noData}>Awaiting packet streams...</td>
                </tr>
              )}
            </tbody>
          </table>

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackError}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button
                className={styles.btnVerify}
                onClick={handleVerify}
                disabled={packetsCount < 15}
                style={{ opacity: packetsCount < 15 ? 0.5 : 1 }}
              >
                🔬 Compile Telemetry Log
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Restart Logger 🔄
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
            **Time-series Streams** represent sequences of data points recorded at uniform time intervals.
            In IoT, sensory streams measure continuous readings (temperatures, sound amplitudes, pressure indices) and package them into sequential data buffers, graphing trends over rolling timelines.
          </p>
        </div>
      </footer>
    </div>
  );
}
