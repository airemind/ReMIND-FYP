import { useState } from 'react';
import { FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi';
import { useNavigate, useSearchParams } from 'react-router-dom';
import logoDark from '../assets/images/logo-dark.png';
import logoLight from '../assets/images/logo-light.png';
import { useTheme } from '../context/ThemeContext';
import { resetPassword } from '../middleware/authMiddleware';
import { getFriendlyError } from '../utils/errorMessage';
import '../styles/Login.css';

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const { theme } = useTheme();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const logo = theme === 'light' ? logoLight : logoDark;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!token) {
      setError('Reset token is missing. Please request a new password reset link.');
      return;
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
      setError(
        'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    try {
      setLoading(true);
      const res = await resetPassword({ token, new_password: newPassword });
      setSuccess(res?.message || 'Password reset successfully. You can now sign in.');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(getFriendlyError(err, 'Failed to reset password. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="auth-shell">
        <button type="button" className="auth-back-link" onClick={() => navigate('/login')}>
          <FiArrowLeft size={16} />
          <span>Back to Sign In</span>
        </button>

        <div className="login-card">
          <div className="auth-brand" onClick={() => navigate('/')}>
            <img src={logo} alt="ReMIND Logo" className="auth-logo-img" />
            <span className="auth-logo-text">ReMIND</span>
          </div>

          <h1 className="auth-heading">Reset Password</h1>
          <p className="auth-subheading">Choose a strong new password for your account.</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="reset-new-password">New Password</label>
              <div className="password-input-wrapper">
                <input
                  id="reset-new-password"
                  type={showNew ? 'text' : 'password'}
                  className="login-input password-input"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label={showNew ? 'Hide password' : 'Show password'}
                >
                  {showNew ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reset-confirm-password">Confirm Password</label>
              <div className="password-input-wrapper">
                <input
                  id="reset-confirm-password"
                  type={showConfirm ? 'text' : 'password'}
                  className="login-input password-input"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {error && <p className="login-error">{error}</p>}
            {success && <p className="login-success">{success}</p>}

            {success ? (
              <button
                type="button"
                className="login-primary-btn"
                onClick={() => navigate('/login')}
              >
                Go to Sign In
              </button>
            ) : (
              <button type="submit" className="login-primary-btn" disabled={loading}>
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

