import React, { useState, useEffect, useRef } from 'react';
import config from './Activity18.config.json';
import styles from './Activity18.module.css';

export default function Activity18() {
  const [useMic, setUseMic] = useState(false);
  const [freqValues, setFreqValues] = useState({ bass: 30, vocal: 40, treble: 15 });
  const [testPattern, setTestPattern] = useState('speaking'); // speaking, kick, whistle
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);

  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);

  // Setup Web Audio API if live mic is toggled
  const startMic = async () => {
    try {
      setFeedback('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;

      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
      setUseMic(true);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const updateFrequencies = () => {
        analyser.getByteFrequencyData(dataArray);
        
        // Sum regions:
        // Bass: first 4 bins (e.g. indices 0-3)
        // Mid/Vocal: indices 4-12
        // Treble: indices 13-31
        let bassSum = 0;
        let vocalSum = 0;
        let trebleSum = 0;

        for (let i = 0; i < 4; i++) bassSum += dataArray[i] || 0;
        for (let i = 4; i < 12; i++) vocalSum += dataArray[i] || 0;
        for (let i = 12; i < bufferLength; i++) trebleSum += dataArray[i] || 0;

        setFreqValues({
          bass: Math.round((bassSum / 4) * 0.8),
          vocal: Math.round((vocalSum / 8) * 0.8),
          treble: Math.round((trebleSum / (bufferLength - 12)) * 0.8)
        });

        animationRef.current = requestAnimationFrame(updateFrequencies);
      };

      updateFrequencies();
    } catch (err) {
      console.warn('Microphone permission blocked or unavailable.', err);
      setFeedback('⚠️ Microphone access blocked or unavailable. Falling back to Simulated Audio pattern mode!');
      setUseMic(false);
    }
  };

  const stopMic = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setUseMic(false);
  };

  useEffect(() => {
    if (useMic) {
      startMic();
    } else {
      stopMic();
    }
    return () => stopMic();
  }, [useMic]);

  // Handle simulated frequency ticks when using mock patterns
  useEffect(() => {
    if (useMic || completed) return;
    const interval = setInterval(() => {
      setFreqValues(prev => {
        let baseBass = 15, baseVocal = 15, baseTreble = 10;
        if (testPattern === 'kick') {
          baseBass = 80 + Math.random() * 15;
          baseVocal = 25 + Math.random() * 10;
          baseTreble = 10 + Math.random() * 5;
        } else if (testPattern === 'whistle') {
          baseBass = 10 + Math.random() * 5;
          baseVocal = 35 + Math.random() * 10;
          baseTreble = 85 + Math.random() * 15;
        } else {
          // human speech
          baseBass = 30 + Math.random() * 10;
          baseVocal = 65 + Math.random() * 15;
          baseTreble = 25 + Math.random() * 10;
        }
        return {
          bass: Math.round(baseBass),
          vocal: Math.round(baseVocal),
          treble: Math.round(baseTreble)
        };
      });
    }, 200);
    return () => clearInterval(interval);
  }, [useMic, testPattern, completed]);

  const verifyFFT = () => {
    setFeedback('🎉 FFT Frequency Analysis locked! All frequency bins categorized successfully. By slicing audio inputs into distinct bins (Low/Mid/High) using Fast Fourier Transforms, speech processing systems can map voice frequencies independent of ambient room noise!');
    setCompleted(true);
    stopMic();
  };

  const resetActivity = () => {
    setFeedback('');
    setCompleted(false);
    setFreqValues({ bass: 30, vocal: 40, treble: 15 });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.badge}>🎙️ Grade 8 Activity {config.activityNumber}</div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.objective}>{config.objective}</p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Panel: Frequency visualizer bars */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>📊 FFT Frequency Bins</h2>
            <button
              className={styles.micToggle}
              onClick={() => {
                if (useMic) stopMic();
                else startMic();
              }}
            >
              {useMic ? '🔴 Stop Microphone' : '🎙️ Use Live Microphone'}
            </button>
          </div>

          <div className={styles.chartContainer}>
            {/* Bass Bar */}
            <div className={styles.barGroup}>
              <span className={styles.barLabel}>Bass (Low-Freq) <br /><small>20Hz - 250Hz</small></span>
              <div className={styles.barOuter}>
                <div
                  className={styles.barInnerBass}
                  style={{ height: `${Math.min(100, freqValues.bass)}%` }}
                />
              </div>
              <span className={styles.dbText}>{freqValues.bass} dB</span>
            </div>

            {/* Vocal Bar */}
            <div className={styles.barGroup}>
              <span className={styles.barLabel}>Vocal (Mid-Freq) <br /><small>250Hz - 2kHz</small></span>
              <div className={styles.barOuter}>
                <div
                  className={styles.barInnerVocal}
                  style={{ height: `${Math.min(100, freqValues.vocal)}%` }}
                />
              </div>
              <span className={styles.dbText}>{freqValues.vocal} dB</span>
            </div>

            {/* Treble Bar */}
            <div className={styles.barGroup}>
              <span className={styles.barLabel}>Treble (High-Freq) <br /><small>2kHz - 20kHz</small></span>
              <div className={styles.barOuter}>
                <div
                  className={styles.barInnerTreble}
                  style={{ height: `${Math.min(100, freqValues.treble)}%` }}
                />
              </div>
              <span className={styles.dbText}>{freqValues.treble} dB</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Simulated sound triggers */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>🔊 Audio Input Generator</h2>
          <p className={styles.panelSubtitle}>Simulate different sound waves to test how the FFT bins respond:</p>

          <div className={styles.selectorGrid}>
            <button
              onClick={() => setTestPattern('speaking')}
              className={`${styles.selBtn} ${testPattern === 'speaking' ? styles.selBtnActive : ''}`}
              disabled={useMic || completed}
            >
              🗣️ Human Speaking (Vocal Peaks)
            </button>
            <button
              onClick={() => setTestPattern('kick')}
              className={`${styles.selBtn} ${testPattern === 'kick' ? styles.selBtnActive : ''}`}
              disabled={useMic || completed}
            >
              🥁 Kick Drum Beat (Bass Peaks)
            </button>
            <button
              onClick={() => setTestPattern('whistle')}
              className={`${styles.selBtn} ${testPattern === 'whistle' ? styles.selBtnActive : ''}`}
              disabled={useMic || completed}
            >
              🎛️ High Pitch Whistle (Treble Peaks)
            </button>
          </div>

          {useMic && (
            <div className={styles.micNote}>
              <span>🎙️ Live Mic Active: Speak, clap, or whistle to see your vocal decibels display on the graph!</span>
            </div>
          )}

          {feedback && (
            <div className={`${styles.feedbackCard} ${completed ? styles.feedbackSuccess : styles.feedbackInfo}`}>
              <p>{feedback}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!completed ? (
              <button className={styles.btnVerify} onClick={verifyFFT}>
                🔬 Analyze FFT Peaks
              </button>
            ) : (
              <button className={styles.btnReset} onClick={resetActivity}>
                Analyze Again 🔄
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
            The **Fast Fourier Transform (FFT)** is a mathematical algorithm that breaks down complex sound pressure waves over time into their individual sine wave frequencies.
            By sorting acoustic inputs into **frequency bins**, models can distinguish low pitches (bass), middle frequencies (human speech), and high frequencies (whistles or bird calls) for advanced auditory processing!
          </p>
        </div>
      </footer>
    </div>
  );
}
