import React, { useState, useEffect } from 'react';
import { useProgress } from '../../shared/hooks/useProgress';
import config from './Activity11.config.json';
import styles from './Activity11.module.css';

const BINS = [
  { id: 'animals', label: 'Animals 🐾' },
  { id: 'food', label: 'Food 🍎' }
];

const INITIAL_ITEMS = [
  { id: 'i1', icon: '🐶', category: 'animals' },
  { id: 'i2', icon: '🍕', category: 'food' },
  { id: 'i3', icon: '🐱', category: 'animals' },
  { id: 'i4', icon: '🍔', category: 'food' },
  { id: 'i5', icon: '🐰', category: 'animals' },
  { id: 'i6', icon: '🥕', category: 'food' },
  { id: 'i7', icon: '🐘', category: 'animals' },
  { id: 'i8', icon: '🍩', category: 'food' }
];

export default function Activity11() {
  const { markComplete } = useProgress(config.id);
  
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [sorted, setSorted] = useState({ animals: [], food: [] });
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverBin, setDragOverBin] = useState(null);
  const [errorBin, setErrorBin] = useState(null);

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.setData('itemId', item.id);
  };

  const handleDragOver = (e, binId) => {
    e.preventDefault();
    setDragOverBin(binId);
  };

  const handleDragLeave = () => {
    setDragOverBin(null);
  };

  const handleDrop = (e, binId) => {
    e.preventDefault();
    setDragOverBin(null);
    
    if (!draggedItem) return;

    if (draggedItem.category === binId) {
      // Correct Bin
      setSorted(prev => ({
        ...prev,
        [binId]: [...prev[binId], draggedItem]
      }));
      setItems(prev => prev.filter(i => i.id !== draggedItem.id));
    } else {
      // Wrong Bin
      setErrorBin(binId);
      setTimeout(() => setErrorBin(null), 500);
    }
    
    setDraggedItem(null);
  };

  useEffect(() => {
    if (items.length === 0) {
      markComplete();
    }
  }, [items, markComplete]);

  return (
    <div className={styles.container}>
      <div className={styles.workspace}>
        
        {items.length === 0 ? (
          <div className={styles.celebration}>
            <h2>🎉 Great Sorting! 🎉</h2>
            <p>You classified all the items correctly into their groups.</p>
          </div>
        ) : (
          <div className={styles.itemsArea}>
            {items.map(item => (
              <div
                key={item.id}
                className={styles.draggableItem}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
              >
                {item.icon}
              </div>
            ))}
          </div>
        )}

        <div className={styles.binsArea}>
          {BINS.map(bin => {
            const isDragOver = dragOverBin === bin.id;
            const isError = errorBin === bin.id;
            
            return (
              <div 
                key={bin.id}
                className={`${styles.bin} ${isDragOver ? styles.dragOver : ''} ${isError ? styles.error : ''}`}
                onDragOver={(e) => handleDragOver(e, bin.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, bin.id)}
              >
                <div className={styles.binHeader}>{bin.label}</div>
                <div className={styles.binContent}>
                  {sorted[bin.id].map(item => (
                    <div key={item.id} className={styles.sortedItem}>
                      {item.icon}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
