import { useState } from 'react';
import { FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import ProfileSetup from '../components/ProfileSetup';
import logoDark from '../assets/images/logo-dark.png';
import logoLight from '../assets/images/logo-light.png';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { checkAvailability, resendVerification, signupUser } from '../middleware/authMiddleware';
import { getFriendlyError } from '../utils/errorMessage';
import '../styles/Signup.css';

const Signup = () => {
  const navigate = useNavigate();

  const { theme } = useTheme();
  const { login } = useAuth();
  const [pendingPatientData, setPendingPatientData] = useState(null);
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState('');
  const [resendMessage, setResendMessage] = useState('');
  const [resendLoading, setResendLoading] = useState(false);

  const logo = theme === 'light' ? logoLight : logoDark;

  /* SIGN UP */

  const handleSignup = async (event) => {
    event.preventDefault();

    if (!username.trim() || !email.trim() || !password.trim()) {
      setError('Please fill all required fields.');
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        'Password must be at least 8 characters long and contain an uppercase letter, lowercase letter, number, and special character.'
      );
      return;
    }

    try {
      setLoading(true);
      setError('');

      const userData = {
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password: password.trim(),
        role: 'patient'
      };

      await checkAvailability({
        email: userData.email,
        username: userData.username
      });

      setPendingPatientData(userData);
      setShowProfileSetup(true);
    } catch (error) {
      console.error(error);

      setError(getFriendlyError(error, 'Unable to validate your account details. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  /* COMPLETE PROFILE */

  const handleProfileComplete = async () => {
    try {
      setLoading(true);
      setError('');

      await signupUser(pendingPatientData);

      setVerificationEmail(pendingPatientData.email);
      setVerificationSent(true);
      setShowProfileSetup(false);
      setPendingPatientData(null);
    } catch (error) {
      console.error(error);

      setError(getFriendlyError(error, 'Failed to create account. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setResendLoading(true);
      setResendMessage('');
      const res = await resendVerification(verificationEmail);
      setResendMessage(res?.message || 'Verification link sent again. Please check your inbox.');
    } catch (err) {
      setResendMessage(getFriendlyError(err, 'Failed to resend verification email.'));
    } finally {
      setResendLoading(false);
    }
  };

  const handleProfileClose = () => {
    setShowProfileSetup(false);
    setPendingPatientData(null);
  };

  return (
    <>
      <div className="signup-page">
        <div className="auth-shell">
          <button type="button" className="auth-back-link" onClick={() => navigate('/')}>
            <FiArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div className="signup-card">
            <div className="auth-brand" onClick={() => navigate('/')}>
              <img src={logo} alt="ReMIND Logo" className="auth-logo-img" />
              <span className="auth-logo-text">ReMIND</span>
            </div>

            {verificationSent ? (
              <>
                <h1 className="auth-heading">Verify your email</h1>
                <p className="auth-subheading">
                  We sent a verification link to <strong>{verificationEmail}</strong>. Please open
                  the link in your inbox to activate your account before signing in.
                </p>

                {resendMessage && (
                  <p className="login-success" style={{ marginBottom: '14px' }}>
                    {resendMessage}
                  </p>
                )}

                <div className="signup-form">
                  <button
                    type="button"
                    className="signup-primary-btn"
                    onClick={() => navigate('/login')}
                  >
                    Go to Sign In
                  </button>
                  <button
                    type="button"
                    className="settings-text-link"
                    onClick={handleResend}
                    disabled={resendLoading}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      color: '#60a5fa'
                    }}
                  >
                    {resendLoading ? 'Resending...' : 'Did not receive the email? Resend link'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <h1 className="auth-heading">Create your account</h1>
                <p className="auth-subheading">Start preserving and reconstructing meaningful memories.</p>

            <form className="signup-form" onSubmit={handleSignup}>
              <div className="auth-field">
                <label htmlFor="signup-username">Username</label>
                <input
                  id="signup-username"
                  type="text"
                  className="signup-input"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-email">Email</label>
                <input
                  id="signup-email"
                  type="email"
                  className="signup-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-password">Password</label>
                <div className="password-input-wrapper">
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    className="signup-input password-input"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div className="password-requirements">
                <div className="password-requirements-title">Password Requirements</div>
                <ul>
                  <li>Minimum 8 characters</li>
                  <li>At least 1 uppercase letter (A-Z)</li>
                  <li>At least 1 lowercase letter (a-z)</li>
                  <li>At least 1 number (0-9)</li>
                  <li>At least 1 special character (!@#$%^&amp;*)</li>
                </ul>
              </div>

              {error && <p className="signup-error">{error}</p>}

              <button type="submit" className="signup-primary-btn" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <p className="signup-footer">
              Already have an account?{' '}
              <span className="signup-link" onClick={() => navigate('/login')}>
                Sign In
              </span>
            </p>
              </>
            )}
          </div>
        </div>
      </div>

      {showProfileSetup && (
        <ProfileSetup onComplete={handleProfileComplete} onClose={handleProfileClose} />
      )}
    </>
  );
};

export default Signup;
