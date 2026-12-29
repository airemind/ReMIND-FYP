import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
import { FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import logoDark from '../assets/images/logo-dark.png';
import logoLight from '../assets/images/logo-light.png';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { forgotPassword } from '../middleware/authMiddleware';
import { getFriendlyError } from '../utils/errorMessage';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotError, setForgotError] = useState('');

  const logo = theme === 'light' ? logoLight : logoDark;

  /* NORMAL LOGIN */

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Please fill all fields.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await login({
        username: email.trim(),
        password: password.trim()
      });

      navigate('/dashboard');
    } catch (error) {
      console.error(error);

      if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        setError(
          'Server took too long to respond. The free-tier server was likely asleep, please click Login again now.'
        );
      } else {
        setError(
          getFriendlyError(error, 'Invalid credentials. Please check your email and password.')
        );
      }
    } finally {
      setLoading(false);
    }
  };

  /* GOOGLE LOGIN */

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');

      const response = await loginWithGoogle({
        token: credentialResponse.credential
      });

      if (response?.is_new_user) {
        navigate('/profile-setup');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error(error);

      setError(getFriendlyError(error, 'Google login failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  /* FORGOT PASSWORD */

  const handleForgotSubmit = async (event) => {
    event.preventDefault();
    setForgotError('');
    setForgotMessage('');

    if (!forgotEmail.trim()) {
      setForgotError('Please enter your account email address.');
      return;
    }

    try {
      setForgotLoading(true);
      const res = await forgotPassword(forgotEmail.trim().toLowerCase());
      setForgotMessage(
        res?.message || 'If an account exists with that email, a password reset link has been sent.'
      );
    } catch (err) {
      setForgotError(getFriendlyError(err, 'Failed to send reset link. Please try again.'));
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="auth-shell">
        <button type="button" className="auth-back-link" onClick={() => navigate('/')}>
          <FiArrowLeft size={16} />
          <span>Back to Home</span>
        </button>

        <div className="login-card">
          <div className="auth-brand" onClick={() => navigate('/')}>
            <img src={logo} alt="ReMIND Logo" className="auth-logo-img" />
            <span className="auth-logo-text">ReMIND</span>
          </div>

          {showForgot ? (
            <>
              <h1 className="auth-heading">Forgot password?</h1>
              <p className="auth-subheading">
                Enter your email address and we will send you a reset link.
              </p>

              <form className="login-form" onSubmit={handleForgotSubmit}>
                <div className="auth-field">
                  <label htmlFor="forgot-email">Email Address</label>
                  <input
                    id="forgot-email"
                    type="email"
                    className="login-input"
                    placeholder="you@example.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                  />
                </div>

                {forgotError && <p className="login-error">{forgotError}</p>}
                {forgotMessage && <p className="login-success">{forgotMessage}</p>}

                <button type="submit" className="login-primary-btn" disabled={forgotLoading}>
                  {forgotLoading ? 'Sending Link...' : 'Send Reset Link'}
                </button>
              </form>

              <p className="login-footer">
                Remembered your password?{' '}
                <span
                  className="signup-link"
                  onClick={() => {
                    setShowForgot(false);
                    setForgotError('');
                    setForgotMessage('');
                  }}
                >
                  Back to Sign In
                </span>
              </p>
            </>
          ) : (
            <>
              <h1 className="auth-heading">Welcome back</h1>
              <p className="auth-subheading">Sign in to continue to your memory workspace.</p>

              <form className="login-form" onSubmit={handleLogin}>
                <div className="auth-field">
                  <label htmlFor="login-email">Email or Username</label>
                  <input
                    id="login-email"
                    type="text"
                    className="login-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="auth-field">
                  <div className="auth-label-row">
                    <label htmlFor="login-password">Password</label>
                    <button
                      type="button"
                      className="auth-forgot-link"
                      onClick={() => {
                        setShowForgot(true);
                        setForgotEmail(email.includes('@') ? email : '');
                      }}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="password-input-wrapper">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      className="login-input password-input"
                      placeholder="Enter your password"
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

                {error && <p className="login-error">{error}</p>}

                <button type="submit" className="login-primary-btn" disabled={loading}>
                  {loading ? 'Logging in...' : 'Sign In'}
                </button>

                {loading && (
                  <p className="auth-wake-note">
                    Free-tier servers sleep after inactivity. Waking up may take ~45 to 60s.
                  </p>
                )}
              </form>

              <div className="login-divider">
                <span>or continue with</span>
              </div>

              <div className="google-login-btn">
                <GoogleLogin
                  onSuccess={handleGoogleLogin}
                  onError={() => setError('Google login failed.')}
                  theme={theme === 'light' ? 'outline' : 'filled_black'}
                  shape="pill"
                />
              </div>

              <p className="login-footer">
                Don&apos;t have an account?{' '}
                <span className="signup-link" onClick={() => navigate('/signup')}>
                  Create one
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
