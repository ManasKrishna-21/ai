import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity14.config.json';
import styles from './Activity14.module.css';

export default function Activity14() {
  const { markComplete } = useProgress(config.id);

  // Leo likes: Space Adventure 🚀, Robot Battle 🤖
  // Sarah likes: Toy Story 🧸, Fairy Tale 🧚
  // Mike likes: Space Adventure 🚀, Robot Battle 🤖, Star Galaxy 🌌
  // Recommended movie should be "Star Galaxy 🌌" because Mike has the same tastes as Leo and likes Star Galaxy.

  const [recommendation, setRecommendation] = useState(null);
  const [draggedMovie, setDraggedMovie] = useState(null);
  const [dragOverSlot, setDragOverSlot] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const handleDragStart = (e, movie) => {
    setDraggedMovie(movie);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOverSlot(true);
  };

  const handleDragLeave = () => {
    setDragOverSlot(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOverSlot(false);
    if (draggedMovie) {
      setRecommendation(draggedMovie);
      setFeedback(null);
    }
  };

  const handleRemoveRecommendation = () => {
    setRecommendation(null);
    setFeedback(null);
  };

  const handleVerify = () => {
    if (!recommendation) {
      setFeedback({ type: 'error', msg: 'Please recommend a movie to Leo first!' });
      return;
    }

    if (recommendation.id === 'star_galaxy') {
      setFeedback({ type: 'success', msg: '🎉 Success! You used collaborative filtering to find the perfect recommendation.' });
      setTimeout(() => {
        setIsFinished(true);
        markComplete();
      }, 2500);
    } else {
      setFeedback({ 
        type: 'error', 
        msg: 'Leo did not like that movie. Compare Leo\'s likes with Sarah and Mike to see who has matching tastes!' 
      });
    }
  };

  const handleReset = () => {
    setRecommendation(null);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className={styles.container}>
        <div className={styles.workspace}>
          <div className={styles.celebration}>
            <h2>🎉 Recommendation Engine Complete! 🎉</h2>
            <p>You used Collaborative Filtering to recommend the perfect movie to Leo.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ margin: 0 }}>{config.title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Find the user with tastes matching Leo's, and recommend their favorite movie to Leo.</p>
      </div>

      <div className={styles.workspace}>
        <div className={styles.profilesColumn}>
          {/* User: Sarah */}
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <span className={styles.avatar}>👩</span>
              <div className={styles.name}>Sarah</div>
            </div>
            <div>Likes:</div>
            <div className={styles.moviesList}>
              <span className={styles.movieBadge}>Toy Story 🧸</span>
              <span className={styles.movieBadge}>Fairy Tale 🧚</span>
            </div>
            <div>Recommendation Option:</div>
            <div className={styles.moviesList}>
              <span 
                className={`${styles.movieBadge} ${styles.draggable}`}
                draggable
                onDragStart={(e) => handleDragStart(e, { id: 'magic_castle', name: 'Magic Castle 🏰' })}
              >
                Magic Castle 🏰
              </span>
            </div>
          </div>

          {/* User: Mike */}
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <span className={styles.avatar}>🧑</span>
              <div className={styles.name}>Mike</div>
            </div>
            <div>Likes:</div>
            <div className={styles.moviesList}>
              <span className={styles.movieBadge}>Space Adventure 🚀</span>
              <span className={styles.movieBadge}>Robot Battle 🤖</span>
            </div>
            <div>Recommendation Option:</div>
            <div className={styles.moviesList}>
              <span 
                className={`${styles.movieBadge} ${styles.draggable}`}
                draggable
                onDragStart={(e) => handleDragStart(e, { id: 'star_galaxy', name: 'Star Galaxy 🌌' })}
              >
                Star Galaxy 🌌
              </span>
            </div>
          </div>
        </div>

        {/* User: Leo */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className={`${styles.profileCard} ${styles.leo}`}>
            <div className={styles.profileHeader}>
              <span className={styles.avatar}>🦁</span>
              <div className={styles.name}>Leo (Target User)</div>
            </div>
            <div>Likes:</div>
            <div className={styles.moviesList}>
              <span className={styles.movieBadge}>Space Adventure 🚀</span>
              <span className={styles.movieBadge}>Robot Battle 🤖</span>
            </div>
          </div>

          <div 
            className={`${styles.recommendSlot} ${dragOverSlot ? styles.dragOver : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {recommendation ? (
              <>
                <span className={styles.slotLabel}>Recommended movie for Leo:</span>
                <span 
                  className={`${styles.movieBadge} ${styles.draggable}`}
                  onClick={handleRemoveRecommendation}
                >
                  {recommendation.name} ✕
                </span>
              </>
            ) : (
              <span className={styles.slotLabel}>Drag the best movie recommendation here!</span>
            )}
          </div>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${styles[feedback.type]}`}>
            {feedback.msg}
          </div>
        )}

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.btnReset}`} onClick={handleReset}>Clear</button>
          <button className={`${styles.btn} ${styles.btnVerify}`} onClick={handleVerify}>Recommend!</button>
        </div>
      </div>
    </div>
  );
}
