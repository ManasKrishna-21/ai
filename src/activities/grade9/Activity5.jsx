import React, { useState } from 'react';
import config from './Activity5.config.json';
import styles from './Activity5.module.css';

export default function Activity5() {
  const [method, setMethod] = useState('GET'); // GET or POST
  const [path, setPath] = useState('/api/sensors');
  const [jsonBody, setJsonBody] = useState('{\n  "heater": "on"\n}');
  const [responseLog, setResponseLog] = useState(null);
  
  const [task1Done, setTask1Done] = useState(false);
  const [task2Done, setTask2Done] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSend = () => {
    if (completed) return;

    let response = {};
    let status = 200;
    let statusText = 'OK';

    if (method === 'GET') {
      if (path === '/api/sensors') {
        status = 200;
        statusText = 'OK';
        response = {
          sensorName: 'living_room_temp',
          type: 'temperature',
          value: 23.5,
          unit: 'celsius',
          timestamp: new Date().toISOString()
        };
        setTask1Done(true);
      } else if (path === '/api/control') {
        status = 405;
        statusText = 'Method Not Allowed';
        response = { error: 'Cannot GET path /api/control. Use POST to actuate devices.' };
      } else {
        status = 404;
        statusText = 'Not Found';
        response = { error: `Endpoint ${path} not found.` };
      }
    } else if (method === 'POST') {
      if (path === '/api/control') {
        // Check body
        try {
          const parsed = JSON.parse(jsonBody.trim());
          if (parsed.heater === 'on') {
            status = 200;
            statusText = 'OK';
            response = {
              success: true,
              actuator: 'space_heater',
              command: 'ACTIVATE',
              systemState: { heater: 'active', targetTemp: '25C' }
            };
            setTask2Done(true);
          } else {
            status = 400;
            statusText = 'Bad Request';
            response = { error: 'Missing or invalid parameters in JSON body. Expected {"heater": "on"}' };
          }
        } catch (e) {
          status = 400;
          statusText = 'Bad Request (JSON Parse Error)';
          response = { error: 'Payload body is not valid JSON format.' };
        }
      } else if (path === '/api/sensors') {
        status = 405;
        statusText = 'Method Not Allowed';
        response = { error: 'Cannot POST to /api/sensors. Use GET to read measurements.' };
      } else {
        status = 404;
        statusText = 'Not Found';
        response = { error: `Endpoint ${path} not found.` };
      }
    }

    setResponseLog({
      method,
      path,
      status,
      statusText,
      payload: JSON.stringify(response, null, 2)
    });
  };

  const handleVerify = () => {
    if (task1Done && task2Done) {
      setFeedback('🎉 Network diagnostic complete! You successfully fetched telemetry logs (GET) and actuated the smart heater (POST). You mastered client-server API exchanges!');
      setCompleted(true);
    } else {
      setFeedback('❌ Tasks incomplete. Complete both task guidelines by configuring and sending the correct requests!');
    }
  };

  const resetActivity = () => {
    setMethod('GET');
    setPath('/api/sensors');
    setJsonBody('{\n  "heater": "on"\n}');
    setResponseLog(null);
    setTask1Done(false);
    setTask2Done(false);
    setFeedback('');
    setCompleted(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🌐 Grade 9 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Request Console */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🎛️ HTTP Request Sandbox</h2>
          <p className={styles.panelSubtitle}>Configure your client-side query parameters:</p>

          <div className={styles.requestBar}>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className={styles.methodSelect}
              disabled={completed}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
            </select>
            <select
              value={path}
              onChange={(e) => setPath(e.target.value)}
              className={styles.pathSelect}
              disabled={completed}
            >
              <option value="/api/sensors">/api/sensors</option>
              <option value="/api/control">/api/control</option>
              <option value="/api/users">/api/users (Invalid path)</option>
            </select>
            <button className={styles.btnSend} onClick={handleSend} disabled={completed}>
              ⚡ Send
            </button>
          </div>

          {method === 'POST' && (
            <div className={styles.bodyBox}>
              <span className={styles.bodyLabel}>POST JSON Body:</span>
              <textarea
                value={jsonBody}
                onChange={(e) => setJsonBody(e.target.value)}
                className={styles.bodyArea}
                disabled={completed}
              />
            </div>
          )}

          {responseLog && (
            <div className={styles.responseBox}>
              <div className={styles.responseHeader}>
                <span>Response Log:</span>
                <span className={responseLog.status === 200 ? styles.status200 : styles.statusErr}>
                  Status: {responseLog.status} {responseLog.statusText}
                </span>
              </div>
              <pre className={styles.payloadPre}>
                <code>{responseLog.payload}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Right Panel: Task checklists */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>📋 Network Mission Board</h2>
          <p className={styles.panelSubtitle}>Perform the following two operations to link the dashboard:</p>

          <div className={styles.taskCard}>
            <div className={styles.taskRow}>
              <span className={task1Done ? styles.taskChecked : styles.taskUnchecked}>
                {task1Done ? '✅' : '⬜'}
              </span>
              <div>
                <strong>Task 1: Fetch Room Telemetry Logs</strong>
                <p className={styles.taskDesc}>Use HTTP GET to retrieve sensor lists from '/api/sensors'</p>
              </div>
            </div>

            <div className={styles.taskRow}>
              <span className={task2Done ? styles.taskChecked : styles.taskUnchecked}>
                {task2Done ? '✅' : '⬜'}
              </span>
              <div>
                <strong>Task 2: Power ON Space Heater</strong>
                <p className={styles.taskDesc}>Use HTTP POST with JSON body payload '{`{"heater": "on"}`}' to path '/api/control'</p>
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
              <button
                className={styles.btnVerify}
                onClick={handleVerify}
                disabled={!task1Done || !task2Done}
                style={{ opacity: (!task1Done || !task2Done) ? 0.5 : 1 }}
              >
                🔬 Verify API Integrations
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Reset Sandbox 🔄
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
            **Web APIs** (Application Programming Interfaces) facilitate communication between clients (apps, browsers) and servers over the internet.
            By defining standard methods—**GET** (to fetch structured properties) and **POST** (to transmit files or actuate status values)—systems coordinate telemetry securely.
          </p>
        </div>
      </footer>
    </div>
  );
}
