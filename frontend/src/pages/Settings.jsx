import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiArrowLeft,
  FiCheck,
  FiDroplet,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiMoon,
  FiSun
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { forgotPassword } from '../middleware/authMiddleware';
import { changeEmail, changePassword } from '../middleware/userMiddleware';
import logoDark from '../assets/images/logo-dark.png';
import logoLight from '../assets/images/logo-light.png';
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

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const Settings = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  const logo = theme === 'light' ? logoLight : logoDark;
  const backTarget = user ? '/dashboard' : '/';
  const backLabel = user ? 'Back to Dashboard' : 'Back to Home';

  /* Change Email State */
  const [currentEmail, setCurrentEmail] = useState(user?.email || '');
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [showEmailPassword, setShowEmailPassword] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailMessage, setEmailMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  /* Change Password State */
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  const handleSendResetLink = async () => {
    setPasswordError('');
    setPasswordMessage('');

    const targetEmail = currentEmail || user?.email;
    if (!targetEmail) {
      setPasswordError('No email address found for your account.');
      return;
    }

    try {
      setResetLoading(true);
      const res = await forgotPassword(targetEmail.trim().toLowerCase());
      setPasswordMessage(
        res?.message ||
          'If an account exists with that email, a password reset link has been sent.'
      );
    } catch (err) {
      setPasswordError(
        err?.response?.data?.detail || err?.message || 'Failed to send reset link.'
      );
    } finally {
      setResetLoading(false);
    }
  };

  const handleChangeEmail = async (e) => {
    e.preventDefault();
    setEmailError('');
    setEmailMessage('');

    if (!newEmail.trim()) {
      setEmailError('Please enter a new email address.');
      return;
    }

    try {
      setEmailLoading(true);
      const res = await changeEmail({
        new_email: newEmail.trim().toLowerCase(),
        current_password: emailPassword
      });
      setCurrentEmail(res?.user?.email || newEmail.trim().toLowerCase());
      setNewEmail('');
      setEmailPassword('');
      setEmailMessage(
        res?.email_notification_sent
          ? 'Email updated. A confirmation has been sent via Brevo.'
          : 'Email updated successfully.'
      );
    } catch (err) {
      setEmailError(err?.response?.data?.detail || err?.message || 'Failed to update email.');
    } finally {
      setEmailLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordMessage('');

    if (!PASSWORD_REGEX.test(newPassword)) {
      setPasswordError(
        'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }

    try {
      setPasswordLoading(true);
      const res = await changePassword({
        current_password: currentPassword,
        new_password: newPassword
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordMessage(
        res?.email_notification_sent
          ? 'Password updated. A security alert has been sent via Brevo.'
          : 'Password updated successfully.'
      );
    } catch (err) {
      setPasswordError(err?.response?.data?.detail || err?.message || 'Failed to update password.');
    } finally {
      setPasswordLoading(false);
    }
  };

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
            <p>Customize how ReMIND looks and manage your account security.</p>
          </div>

          {/* APPEARANCE */}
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

          {/* ACCOUNT SECURITY: EMAIL & PASSWORD */}
          <div className="settings-account-grid">
            <section className="settings-card">
              <div className="settings-section-head with-icon">
                <span className="settings-card-icon">
                  <FiMail size={18} />
                </span>
                <div>
                  <h2>Change Email</h2>
                  <p>
                    Current: <strong>{currentEmail || 'Not available'}</strong>
                  </p>
                </div>
              </div>

              <form className="settings-form" onSubmit={handleChangeEmail}>
                <div className="settings-field">
                  <label htmlFor="settings-new-email">New Email Address</label>
                  <input
                    id="settings-new-email"
                    type="email"
                    className="settings-input"
                    placeholder="new.email@example.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                  />
                </div>

                <div className="settings-field">
                  <label htmlFor="settings-email-password">Current Password</label>
                  <div className="settings-password-wrap">
                    <input
                      id="settings-email-password"
                      type={showEmailPassword ? 'text' : 'password'}
                      className="settings-input"
                      placeholder="Confirm with your password"
                      value={emailPassword}
                      onChange={(e) => setEmailPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="settings-eye-btn"
                      onClick={() => setShowEmailPassword((prev) => !prev)}
                      aria-label={showEmailPassword ? 'Hide password' : 'Show password'}
                    >
                      {showEmailPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>

                {emailError && <p className="settings-alert error">{emailError}</p>}
                {emailMessage && <p className="settings-alert success">{emailMessage}</p>}

                <button type="submit" className="settings-primary-btn" disabled={emailLoading}>
                  {emailLoading ? 'Updating Email...' : 'Update Email'}
                </button>
              </form>
            </section>

            <section className="settings-card">
              <div className="settings-section-head with-icon">
                <span className="settings-card-icon">
                  <FiLock size={18} />
                </span>
                <div>
                  <h2>Change Password</h2>
                  <p>Use at least 8 characters with uppercase, lowercase, number &amp; symbol.</p>
                </div>
              </div>

              <form className="settings-form" onSubmit={handleChangePassword}>
                <div className="settings-field">
                  <label htmlFor="settings-current-password">Current Password</label>
                  <div className="settings-password-wrap">
                    <input
                      id="settings-current-password"
                      type={showCurrentPassword ? 'text' : 'password'}
                      className="settings-input"
                      placeholder="Enter current password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="settings-eye-btn"
                      onClick={() => setShowCurrentPassword((prev) => !prev)}
                      aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                    >
                      {showCurrentPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="settings-field">
                  <label htmlFor="settings-new-password">New Password</label>
                  <div className="settings-password-wrap">
                    <input
                      id="settings-new-password"
                      type={showNewPassword ? 'text' : 'password'}
                      className="settings-input"
                      placeholder="Create a strong password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="settings-eye-btn"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    >
                      {showNewPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="settings-field">
                  <label htmlFor="settings-confirm-password">Confirm New Password</label>
                  <div className="settings-password-wrap">
                    <input
                      id="settings-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      className="settings-input"
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="settings-eye-btn"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                </div>

                {passwordError && <p className="settings-alert error">{passwordError}</p>}
                {passwordMessage && <p className="settings-alert success">{passwordMessage}</p>}

                <button type="submit" className="settings-primary-btn" disabled={passwordLoading}>
                  {passwordLoading ? 'Updating Password...' : 'Update Password'}
                </button>

                <button
                  type="button"
                  className="settings-text-link"
                  onClick={handleSendResetLink}
                  disabled={resetLoading}
                >
                  {resetLoading
                    ? 'Sending reset link...'
                    : 'Forgot your current password? Send a reset link'}
                </button>
              </form>
            </section>
          </div>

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
