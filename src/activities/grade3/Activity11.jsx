import React, { useState, useEffect, useRef } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

// State Machine Definition
const STATES = {
  GREETING: {
    botMessage: "Hello! I am FoodBot. How can I help you today?",
    options: [
      { text: "I want to order pizza", nextState: "ORDERING" },
      { text: "Goodbye", nextState: "END" }
    ]
  },
  ORDERING: {
    botMessage: "Great! What size pizza would you like?",
    options: [
      { text: "Large please", nextState: "CONFIRMING" },
      { text: "Actually, cancel my order", nextState: "GREETING" }
    ]
  },
  CONFIRMING: {
    botMessage: "A large pizza. Is that correct?",
    options: [
      { text: "Yes", nextState: "SUCCESS" },
      { text: "No, change it", nextState: "ORDERING" }
    ]
  },
  SUCCESS: {
    botMessage: "Your pizza is ordered! Anything else?",
    options: [
      { text: "No thanks, goodbye", nextState: "END" }
    ]
  },
  END: {
    botMessage: "Goodbye! Have a great day.",
    options: []
  }
};

export default function Activity11() {
  const { markComplete } = useProgress(config.id);
  
  const [currentState, setCurrentState] = useState('GREETING');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'bot', text: STATES['GREETING'].botMessage }
  ]);
  
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  
  const chatEndRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom of chat
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleUserReply = (option) => {
    // Add user message
    setChatHistory(prev => [...prev, { sender: 'user', text: option.text }]);
    
    // Transition State
    const nextState = option.nextState;
    setCurrentState(nextState);

    // Add bot response after delay
    setTimeout(() => {
      setChatHistory(prev => [...prev, { sender: 'bot', text: STATES[nextState].botMessage }]);
      
      if (nextState === 'END') {
        setIsFinished(true);
        markComplete();
      }
    }, 800);
  };

  const handleReset = () => {
    setCurrentState('GREETING');
    setChatHistory([{ sender: 'bot', text: STATES['GREETING'].botMessage }]);
    setIsFinished(false);
    setFeedback(null);
  };

  return (
    <div className={styles.container}>
      
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Chat with the bot to see how its State changes.</p>
      </div>

      <div className={styles.workspace}>

        <div className={styles.diagramPanel}>
          <div className={styles.diagramTitle}>Bot State Machine</div>
          
          <div className={`${styles.stateNode} ${currentState === 'GREETING' ? styles.active : ''}`}>
            1. GREETING
          </div>
          <div className={styles.arrow}>↓</div>
          <div className={`${styles.stateNode} ${currentState === 'ORDERING' ? styles.active : ''}`}>
            2. ORDERING
          </div>
          <div className={styles.arrow}>↓</div>
          <div className={`${styles.stateNode} ${currentState === 'CONFIRMING' ? styles.active : ''}`}>
            3. CONFIRMING
          </div>
          <div className={styles.arrow}>↓</div>
          <div className={`${styles.stateNode} ${currentState === 'SUCCESS' ? styles.active : ''}`}>
            4. SUCCESS
          </div>
          <div className={styles.arrow}>↓</div>
          <div className={`${styles.stateNode} ${currentState === 'END' ? styles.active : ''}`}>
            5. END
          </div>
        </div>

        <div className={styles.chatPanel}>
          
          <div className={styles.chatHistory}>
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`${styles.message} ${styles[msg.sender]}`}>
                {msg.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {!isFinished ? (
            <div className={styles.chatInputArea}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                Choose your reply:
              </div>
              {STATES[currentState].options.map((opt, idx) => (
                <button 
                  key={idx} 
                  className={styles.replyBtn}
                  onClick={() => handleUserReply(opt)}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          ) : (
            <div className={styles.chatInputArea} style={{ alignItems: 'center' }}>
              <button className={styles.replyBtn} onClick={handleReset} style={{ width: 'auto', padding: '0.5rem 2rem' }}>
                Restart Chat
              </button>
            </div>
          )}
          
        </div>

        {isFinished && (
          <div className={styles.celebration}>
            <h2>🎉 State Machine Master! 🎉</h2>
            <p>You successfully navigated the chatbot's states.</p>
          </div>
        )}

      </div>
    </div>
  );
}
