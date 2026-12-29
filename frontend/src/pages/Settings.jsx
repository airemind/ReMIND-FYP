import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiDroplet, FiMoon, FiSun } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import logoDark from '../assets/images/ReMIND-LOGO-DARK.png';
import logoLight from '../assets/images/ReMIND-LOGO-LIGHT.png';
import '../styles/Settings.css';

const THEME_OPTIONS = [
  {
    id: 'default',
    name: 'Default',
    subtitle: 'Cosmic Blue',
    description: 'Deep midnight navy paired with glowing electric blue and indigo accents.',
    icon: <FiDroplet size={18} />,
    previewClass: 'preview-default'
  },
  {
    id: 'light',
    name: 'Light',
    subtitle: 'Crisp Daylight',
    description: 'Clean white surfaces with soft slate borders and vibrant indigo highlights.',
    icon: <FiSun size={18} />,
    previewClass: 'preview-light'
  },
  {
    id: 'dark',
    name: 'Dark',
    subtitle: 'Neutral Charcoal',
    description: 'Calm low-glare charcoal gray designed for comfortable night-time reading.',
    icon: <FiMoon size={18} />,
    previewClass: 'preview-dark'
  }
];

const Settings = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  const logo = theme === 'light' ? logoLight : logoDark;
  const backTarget = user ? '/dashboard' : '/';
  const backLabel = user ? 'Back to Dashboard' : 'Back to Home';

  return (
    <div className="settings-page">
      <header className="settings-header">
        <button
          type="button"
          className="settings-brand"
          onClick={() => navigate(backTarget)}
          aria-label="Go back"
        >
          <img src={logo} alt="ReMIND Logo" className="settings-logo-img" />
          <span className="settings-logo-text">ReMIND</span>
        </button>

        <button
          type="button"
          className="settings-back-btn"
          onClick={() => navigate(backTarget)}
        >
          <FiArrowLeft size={16} />
          <span>{backLabel}</span>
        </button>
      </header>

      <main className="settings-main">
        <div className="settings-container">
          <div className="settings-title-block">
            <span className="settings-eyebrow">Preferences</span>
            <h1>Settings</h1>
            <p>Customize how ReMIND looks and feels across every page.</p>
          </div>

          <section className="settings-card">
            <div className="settings-section-head">
              <h2>Appearance</h2>
              <p>Choose your preferred theme. Changes apply immediately and are saved automatically.</p>
            </div>

            <div className="theme-options-grid">
              {THEME_OPTIONS.map((option) => {
                const isActive = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`theme-option-card ${isActive ? 'active' : ''}`}
                    onClick={() => setTheme(option.id)}
                    aria-pressed={isActive}
                  >
                    <div className={`theme-preview ${option.previewClass}`}>
                      <div className="preview-sidebar" />
                      <div className="preview-content">
                        <div className="preview-bar" />
                        <div className="preview-lines">
                          <span />
                          <span className="short" />
                        </div>
                        <div className="preview-accent-pill" />
                      </div>
                      {isActive && (
                        <span className="theme-active-check" aria-hidden="true">
                          <FiCheck size={14} />
                        </span>
                      )}
                    </div>

                    <div className="theme-option-body">
                      <div className="theme-option-title-row">
                        <span className="theme-option-icon">{option.icon}</span>
                        <div>
                          <strong>{option.name}</strong>
                          <span className="theme-option-sub">{option.subtitle}</span>
                        </div>
                      </div>
                      <p>{option.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="settings-card settings-links-card">
            <div className="settings-links-row">
              <div>
                <h3>Legal &amp; Policies</h3>
                <p>Review our terms of use, privacy approach, and platform guidelines.</p>
              </div>
              <button
                type="button"
                className="settings-outline-btn"
                onClick={() => navigate('/terms')}
              >
                Terms &amp; Conditions
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Settings;

