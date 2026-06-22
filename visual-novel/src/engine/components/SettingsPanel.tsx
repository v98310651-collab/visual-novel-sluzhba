import { useState, useEffect } from 'react';
import type { UISettings } from '../types';
import styles from './SettingsPanel.module.css';

interface SettingsPanelProps {
  settings: UISettings;
  onSave: (settings: UISettings) => void;
  onClose: () => void;
}

const defaultSettings: UISettings = {
  textSpeed: 'normal',
  autoPlayDelay: 3000,
  masterVolume: 80,
  musicVolume: 60,
  sfxVolume: 80,
};

const TEXT_SPEED_OPTIONS = [
  { value: 'slow', label: 'Медленно' },
  { value: 'normal', label: 'Нормально' },
  { value: 'fast', label: 'Быстро' },
  { value: 'instant', label: 'Мгновенно' },
];

export function SettingsPanel({ settings, onSave, onClose }: SettingsPanelProps) {
  const [localSettings, setLocalSettings] = useState<UISettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleChange = <K extends keyof UISettings>(key: K, value: UISettings[K]) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  const handleReset = () => {
    setLocalSettings(defaultSettings);
  };

  const getTextSpeedLabel = () => {
    const option = TEXT_SPEED_OPTIONS.find(o => o.value === localSettings.textSpeed);
    return option?.label || 'Нормально';
  };

  return (
    <div className={styles.settingsPanel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Настройки</h2>
        <button className={styles.closeButton} onClick={onClose}>
          ✕ Закрыть
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.setting}>
          <div className={styles.settingLabel}>
            Скорость текста
            <span className={styles.settingValue}>{getTextSpeedLabel()}</span>
          </div>
          <select
            className={styles.select}
            value={localSettings.textSpeed}
            onChange={e => handleChange('textSpeed', e.target.value as UISettings['textSpeed'])}
          >
            {TEXT_SPEED_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.setting}>
          <div className={styles.settingLabel}>
            Автопрокрутка (мс)
            <span className={styles.settingValue}>{localSettings.autoPlayDelay}мс</span>
          </div>
          <div className={styles.sliderContainer}>
            <span>500</span>
            <input
              type="range"
              className={styles.slider}
              min="500"
              max="10000"
              step="500"
              value={localSettings.autoPlayDelay}
              onChange={e => handleChange('autoPlayDelay', parseInt(e.target.value))}
            />
            <span>10000</span>
          </div>
        </div>

        <div className={styles.setting}>
          <div className={styles.settingLabel}>
            Общая громкость
            <span className={styles.settingValue}>{localSettings.masterVolume}%</span>
          </div>
          <div className={styles.sliderContainer}>
            <span>🔈</span>
            <input
              type="range"
              className={styles.slider}
              min="0"
              max="100"
              value={localSettings.masterVolume}
              onChange={e => handleChange('masterVolume', parseInt(e.target.value))}
            />
            <span>🔊</span>
          </div>
        </div>

        <div className={styles.setting}>
          <div className={styles.settingLabel}>
            Громкость музыки
            <span className={styles.settingValue}>{localSettings.musicVolume}%</span>
          </div>
          <div className={styles.sliderContainer}>
            <span>🔈</span>
            <input
              type="range"
              className={styles.slider}
              min="0"
              max="100"
              value={localSettings.musicVolume}
              onChange={e => handleChange('musicVolume', parseInt(e.target.value))}
            />
            <span>🔊</span>
          </div>
        </div>

        <div className={styles.setting}>
          <div className={styles.settingLabel}>
            Громкость эффектов
            <span className={styles.settingValue}>{localSettings.sfxVolume}%</span>
          </div>
          <div className={styles.sliderContainer}>
            <span>🔈</span>
            <input
              type="range"
              className={styles.slider}
              min="0"
              max="100"
              value={localSettings.sfxVolume}
              onChange={e => handleChange('sfxVolume', parseInt(e.target.value))}
            />
            <span>🔊</span>
          </div>
        </div>

        <div className={styles.buttons}>
          <button className={`${styles.button} ${styles.resetButton}`} onClick={handleReset}>
            Сбросить
          </button>
          <button className={`${styles.button} ${styles.saveButton}`} onClick={handleSave}>
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsPanel;
