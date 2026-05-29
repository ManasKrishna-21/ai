import React, { useState } from 'react';
import styles from './Activity3.module.css';
import config from './Activity3.config.json';

export default function Activity3() {
  const [activeTab, setActiveTab] = useState('light');
  
  // Light Sensor State
  const [brightness, setBrightness] = useState(50);
  const [lightThreshold, setLightThreshold] = useState(30);
  
  // Temp Sensor State
  const [temperature, setTemperature] = useState(20);
  const [tempThreshold, setTempThreshold] = useState(25);

  const isLampOn = brightness < lightThreshold;
  const isFanOn = temperature > tempThreshold;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{config.title}</h1>
        <p>{config.objective}</p>
      </header>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'light' ? styles.active : ''}`}
          onClick={() => setActiveTab('light')}
        >
          💡 Light Sensor
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'temp' ? styles.active : ''}`}
          onClick={() => setActiveTab('temp')}
        >
          🌡️ Temperature Sensor
        </button>
      </div>

      <div className={styles.simulationCard}>
        {activeTab === 'light' && (
          <div className={styles.simulation}>
            <div className={styles.visualArea} style={{ backgroundColor: `rgba(0, 0, 0, ${1 - brightness/100})` }}>
              <div className={styles.environment} style={{ color: brightness > 50 ? '#0f172a' : '#ffffff' }}>
                {brightness > 70 ? '☀️ Sunny' : brightness > 30 ? '⛅ Cloudy' : '🌙 Night'}
              </div>
              <div className={`${styles.device} ${isLampOn ? styles.lampOn : styles.lampOff}`}>
                {isLampOn ? '💡 Streetlamp ON' : '🏮 Streetlamp OFF'}
              </div>
            </div>
            
            <div className={styles.controls}>
              <div className={styles.controlGroup}>
                <label>
                  <strong>Input:</strong> Brightness Level ({brightness}%)
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className={styles.slider}
                />
              </div>
              
              <div className={styles.controlGroup}>
                <label>
                  <strong>Rule:</strong> Turn lamp ON when brightness is below ({lightThreshold}%)
                </label>
                <input 
                  type="range" 
                  min="10" 
                  max="90" 
                  value={lightThreshold}
                  onChange={(e) => setLightThreshold(Number(e.target.value))}
                  className={styles.thresholdSlider}
                />
              </div>
            </div>
            
            <div className={styles.explanation}>
              <strong>How it works:</strong> The light sensor detects the brightness (INPUT). If the brightness is less than the threshold ({lightThreshold}%), the computer sends a signal to turn the lamp on (OUTPUT).
            </div>
          </div>
        )}

        {activeTab === 'temp' && (
          <div className={styles.simulation}>
            <div className={styles.visualAreaTemp}>
              <div className={styles.thermometerContainer}>
                <div className={styles.thermometer}>
                  <div 
                    className={styles.mercury} 
                    style={{ height: `${(temperature / 40) * 100}%`, backgroundColor: temperature > 30 ? '#e53e3e' : temperature > 15 ? '#dd6b20' : '#3182ce' }}
                  ></div>
                </div>
                <span>{temperature}°C</span>
              </div>
              
              <div className={`${styles.fan} ${isFanOn ? styles.fanSpinning : ''}`}>
                <div className={styles.fanBlades}>🌀</div>
                <div className={styles.fanStatus}>{isFanOn ? 'Fan ON' : 'Fan OFF'}</div>
              </div>
            </div>
            
            <div className={styles.controls}>
              <div className={styles.controlGroup}>
                <label>
                  <strong>Input:</strong> Room Temperature ({temperature}°C)
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="40" 
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className={styles.slider}
                />
              </div>
              
              <div className={styles.controlGroup}>
                <label>
                  <strong>Rule:</strong> Turn fan ON when temperature is above ({tempThreshold}°C)
                </label>
                <input 
                  type="range" 
                  min="10" 
                  max="35" 
                  value={tempThreshold}
                  onChange={(e) => setTempThreshold(Number(e.target.value))}
                  className={styles.thresholdSlider}
                />
              </div>
            </div>
            
            <div className={styles.explanation}>
              <strong>How it works:</strong> The temperature sensor detects the heat (INPUT). If the temperature is greater than the threshold ({tempThreshold}°C), the computer sends a signal to turn the fan on (OUTPUT).
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
