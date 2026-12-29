import { useEffect, useState } from 'react';
import { FiArrowLeft, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { useNavigate, useSearchParams } from 'react-router-dom';
import logoDark from '../assets/images/logo-dark.png';
import logoLight from '../assets/images/logo-light.png';
import { useTheme } from '../context/ThemeContext';
import { verifyEmail } from '../middleware/authMiddleware';
import { getFriendlyError } from '../utils/errorMessage';
import '../styles/Login.css';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const { theme } = useTheme();

  const [status, setStatus] = useState('verifying'); // 'verifying' | 'success' | 'error'
  const [message, setMessage] = useState('');

  const logo = theme === 'light' ? logoLight : logoDark;

  useEffect(() => {
    let active = true;

    const runVerification = async () => {
      if (!token) {
        if (active) {
          setStatus('error');
          setMessage('Verification link is missing or invalid.');
        }
        return;
      }

      try {
        const res = await verifyEmail(token);
        if (active) {
          setStatus('success');
          setMessage(res?.message || 'Email verified successfully. You can now sign in.');
        }
      } catch (err) {
        if (active) {
          setStatus('error');
          setMessage(
            getFriendlyError(err, 'Verification link is invalid or has expired.')
          );
        }
      }
    };

    runVerification();
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <div className="login-page">
      <div className="auth-shell">
        <button type="button" className="auth-back-link" onClick={() => navigate('/')}>
          <FiArrowLeft size={16} />
          <span>Back to Home</span>
        </button>

        <div className="login-card" style={{ textAlign: 'center' }}>
          <div className="auth-brand" onClick={() => navigate('/')} style={{ justifyContent: 'center' }}>
            <img src={logo} alt="ReMIND Logo" className="auth-logo-img" />
            <span className="auth-logo-text">ReMIND</span>
          </div>

          {status === 'verifying' && (
            <>
              <h1 className="auth-heading">Verifying your email...</h1>
              <p className="auth-subheading">Please wait a moment while we activate your account.</p>
            </>
          )}

          {status === 'success' && (
            <>
              <FiCheckCircle size={46} color="#22c55e" style={{ marginBottom: '12px' }} />
              <h1 className="auth-heading">Email Verified</h1>
              <p className="auth-subheading">{message}</p>
              <button
                type="button"
                className="login-primary-btn"
                style={{ width: '100%' }}
                onClick={() => navigate('/login')}
              >
                Continue to Sign In
              </button>
            </>
          )}

          {status === 'error' && (
            <>
              <FiXCircle size={46} color="#ef4444" style={{ marginBottom: '12px' }} />
              <h1 className="auth-heading">Verification Failed</h1>
              <p className="auth-subheading">{message}</p>
              <button
                type="button"
                className="login-primary-btn"
                style={{ width: '100%' }}
                onClick={() => navigate('/login')}
              >
                Back to Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;

