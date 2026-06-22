import { useState, useEffect } from 'react';
import { getAllSaveSlots, formatTimestamp, formatPlayTime, deleteSave, type SaveSlotInfo } from '../state';
import styles from './SaveLoadScreen.module.css';

interface SaveLoadScreenProps {
  mode: 'save' | 'load';
  onSave: (slot: number) => void;
  onLoad: (slot: number) => void;
  onClose: () => void;
}

export function SaveLoadScreen({ mode, onSave, onLoad, onClose }: SaveLoadScreenProps) {
  const [slots, setSlots] = useState<SaveSlotInfo[]>([]);

  useEffect(() => {
    setSlots(getAllSaveSlots());
  }, []);

  const handleSlotClick = (slot: SaveSlotInfo) => {
    if (mode === 'save') {
      onSave(slot.slot);
    } else if (slot.exists) {
      onLoad(slot.slot);
    }
  };

  const handleDelete = (e: React.MouseEvent, slot: number) => {
    e.stopPropagation();
    if (window.confirm('Удалить сохранение?')) {
      deleteSave(slot);
      setSlots(getAllSaveSlots());
    }
  };

  return (
    <div className={styles.saveLoadScreen}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {mode === 'save' ? 'Сохранить игру' : 'Загрузить игру'}
        </h2>
        <button className={styles.closeButton} onClick={onClose}>
          ✕ Закрыть
        </button>
      </div>

      <div className={styles.slots}>
        {slots.map(slot => (
          <div
            key={slot.slot}
            className={`${styles.slot} ${slot.exists ? '' : styles.empty} ${slot.slot === 0 ? styles.autoSave : ''}`}
            onClick={() => handleSlotClick(slot)}
            style={{ position: 'relative' }}
          >
            {slot.exists ? (
              <>
                <div className={styles.slotInfo}>
                  <span className={styles.slotNumber}>
                    Слот {slot.slot === 0 ? '(Автосохранение)' : slot.slot}
                  </span>
                  <span className={styles.slotChapter}>
                    {slot.chapter || 'Неизвестная глава'}
                  </span>
                  <span className={styles.slotScene}>
                    Сцена: {slot.scene}
                  </span>
                  <span className={styles.slotTime}>
                    {formatTimestamp(slot.timestamp)}
                    {slot.playTime !== undefined && ` • ${formatPlayTime(slot.playTime)}`}
                  </span>
                </div>
                <button 
                  className={styles.deleteButton}
                  onClick={(e) => handleDelete(e, slot.slot)}
                >
                  Удалить
                </button>
              </>
            ) : (
              <span className={styles.emptyText}>
                {slot.slot === 0 ? 'Нет автосохранения' : `Слот ${slot.slot} пуст`}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SaveLoadScreen;
