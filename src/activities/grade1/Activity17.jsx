import React, { useState } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity17.config.json';
import styles from './Activity17.module.css';
import { Eraser } from 'lucide-react';

const COLORS = [
  '#000000', // Black
  '#ef4444', // Red
  '#3b82f6', // Blue
  '#10b981', // Green
  '#eab308', // Yellow
  '#a855f7', // Purple
  '#f97316', // Orange
  '#ffffff', // White (Eraser)
];

const GRID_SIZE = 8;

export default function Activity17() {
  const { markComplete } = useProgress(config.id);
  
  const [grid, setGrid] = useState(Array(GRID_SIZE * GRID_SIZE).fill('#ffffff'));
  const [currentColor, setCurrentColor] = useState('#000000');
  const [isDrawing, setIsDrawing] = useState(false);
  const [savedArtwork, setSavedArtwork] = useState(null);

  const handleMouseDown = (index) => {
    setIsDrawing(true);
    colorPixel(index);
  };

  const handleMouseEnter = (index) => {
    if (isDrawing) {
      colorPixel(index);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const colorPixel = (index) => {
    setGrid(prev => {
      const newGrid = [...prev];
      newGrid[index] = currentColor;
      return newGrid;
    });
  };

  const handleClear = () => {
    setGrid(Array(GRID_SIZE * GRID_SIZE).fill('#ffffff'));
  };

  const handleSave = () => {
    setSavedArtwork([...grid]);
    markComplete();
  };

  if (savedArtwork) {
    return (
      <div className={styles.container}>
        <div className={styles.celebration}>
          <h2>🎉 Masterpiece Saved! 🎉</h2>
          <p>You created digital art using pixels!</p>
          
          <div className={styles.galleryFrame}>
            <div className={styles.miniGrid}>
              {savedArtwork.map((color, i) => (
                <div key={i} className={styles.miniPixel} style={{ backgroundColor: color }} />
              ))}
            </div>
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <button className={styles.btn} onClick={() => setSavedArtwork(null)}>
              Draw Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
      <div className={styles.workspace}>
        
        <div className={styles.gridSection}>
          <div className={styles.pixelGrid}>
            {grid.map((color, index) => (
              <div
                key={index}
                className={styles.pixel}
                style={{ backgroundColor: color }}
                onMouseDown={() => handleMouseDown(index)}
                onMouseEnter={() => handleMouseEnter(index)}
              />
            ))}
          </div>
        </div>

        <div className={styles.paletteSection}>
          <div className={styles.paletteTitle}>Colors</div>
          
          <div className={styles.colors}>
            {COLORS.map(color => {
              const isEraser = color === '#ffffff';
              return (
                <button
                  key={color}
                  className={`${styles.colorBtn} ${isEraser ? styles.eraser : ''} ${currentColor === color ? styles.active : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setCurrentColor(color)}
                  title={isEraser ? 'Eraser' : 'Color'}
                >
                  {isEraser && <Eraser size={24} color="#666" />}
                </button>
              );
            })}
          </div>

          <div className={styles.actions}>
            <button className={`${styles.btn} ${styles.btnClear}`} onClick={handleClear}>
              Clear Canvas
            </button>
            <button className={`${styles.btn} ${styles.btnSave}`} onClick={handleSave}>
              Save Picture
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
