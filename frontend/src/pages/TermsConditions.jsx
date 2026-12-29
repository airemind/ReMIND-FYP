import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import '../styles/TermsConditions.css';
import logoLight from '../assets/images/ReMIND-LOGO-LIGHT.png';
import logoDark from '../assets/images/ReMIND-LOGO-DARK.png';
import { FiArrowLeft, FiHelpCircle } from 'react-icons/fi';

const TermsConditions = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <div className={`page ${showHelp ? 'blur-active' : ''}`}>
        <header className="header">
          <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <img
              src={theme === 'light' ? logoLight : logoDark}
              alt="ReMIND Logo"
              className="logo-image"
            />
            <span className="logo-text">ReMIND</span>
          </div>

          <div className="header-actions">
            <button type="button" className="back-home-button" onClick={() => navigate('/')}>
              <FiArrowLeft size={16} />
              <span>Home</span>
            </button>
          </div>
        </header>

        <main className="content">
          <span className="terms-eyebrow">Legal &amp; Guidelines</span>
          <h1 className="title">Terms &amp; Conditions</h1>
          <p className="terms-subtitle">
            Please read these Terms &amp; Conditions carefully before accessing or using the ReMIND
            platform. By creating an account or continuing to use our services, you agree to be
            bound by these terms.
          </p>

          <ol className="terms-list">
            <li>
              <span>
                <strong>Account Access &amp; Security:</strong> Authentication is required to access
                the platform. You are responsible for maintaining the confidentiality of your login
                credentials and for all activity conducted under your account. If you are new to
                ReMIND, you may{' '}
                <span className="link" onClick={() => navigate('/signup')}>
                  create an account
                </span>{' '}
                to begin.
              </span>
            </li>
            <li>
              <span>
                <strong>Beta Release &amp; Service Availability:</strong> ReMIND is currently
                provided as a beta release for research and demonstration purposes. Features may be
                modified, updated, or temporarily unavailable without prior notice, and the service
                is provided on an &quot;as is&quot; and &quot;as available&quot; basis.
              </span>
            </li>
            <li>
              <span>
                <strong>Privacy &amp; Data Protection:</strong> We prioritize the confidentiality of
                your personal data, conversations, and uploaded media. Information is protected in
                transit and at rest using modern security practices and is handled strictly for
                delivering memory reconstruction features within the platform.
              </span>
            </li>
            <li>
              <span>
                <strong>AI Accuracy &amp; Non-Medical Disclaimer:</strong> ReMIND relies on
                artificial intelligence models that may produce incomplete or inaccurate outputs.
                All generated content is intended solely as supportive assistance and does not
                constitute medical, clinical, or professional advice. Always verify critical
                information independently.
              </span>
            </li>
            <li>
              <span>
                <strong>Acceptable Use:</strong> You agree to use ReMIND lawfully and responsibly.
                You must not upload malicious files, infringe upon the privacy or rights of others,
                attempt to reverse-engineer or disrupt system services, or misuse the platform for
                unauthorized purposes.
              </span>
            </li>
            <li>
              <span>
                <strong>Intellectual Property:</strong> All platform software, branding, interface
                designs, and underlying workflows remain the intellectual property of the ReMIND
                team. You retain ownership of the personal content and media you upload to your
                account.
              </span>
            </li>
            <li>
              <span>
                <strong>Limitation of Liability:</strong> To the fullest extent permitted by law,
                ReMIND and its developers shall not be liable for any indirect, incidental, or
                consequential damages arising from your use of the platform, temporary downtime, or
                reliance on AI-generated responses.
              </span>
            </li>
          </ol>

          <div className="terms-warning">
            By accessing or using ReMIND, you acknowledge that you have read, understood, and agreed
            to these <span className="highlight">Terms &amp; Conditions</span>.
          </div>
        </main>

        <div className="help-button" onClick={() => setShowHelp(true)}>
          <FiHelpCircle size={18} />
          <span>Need Help?</span>
        </div>
      </div>

      {showHelp && (
        <div className="help-overlay" onClick={() => setShowHelp(false)}>
          <div className="help-modal" onClick={(e) => e.stopPropagation()}>
            <div className="help-modal-header">
              <h3>Welcome to ReMIND AI</h3>
              <button className="close-help" onClick={() => setShowHelp(false)}>
                ×
              </button>
            </div>
            <div className="help-modal-content">
              <p>
                ReMIND is an AI-powered memory reconstruction and journaling platform designed to
                help users preserve, organize, and reflect on meaningful experiences through
                intelligent AI assistance.
              </p>
              <h4>Getting Started</h4>
              <ul>
                <li>Create an account and sign in securely.</li>
                <li>
                  Share your thoughts, memories, conversations, voice notes, images, or experiences.
                </li>
                <li>
                  Allow ReMIND AI to help reconstruct memories and generate meaningful insights.
                </li>
                <li>
                  Review your memory timeline, conversations, and AI-generated reflections anytime.
                </li>
                <li>
                  Use the platform responsibly and verify important information before making
                  decisions.
                </li>
              </ul>
              <h4>How to use ReMIND AI?</h4>
              <ul>
                <li>
                  <strong>Supported Images:</strong> You can upload photographs in{' '}
                  <strong>JPG, JPEG, PNG, or WebP</strong> format. ReMIND analyzes visual cues,
                  people, clothing, and surroundings to help reconstruct forgotten moments.
                </li>
                <li>
                  <strong>Supported Audio &amp; Voice Notes:</strong> You can upload voice notes and
                  audio clips in <strong>MP3, WAV, or OGG</strong> format (including standard
                  WhatsApp voice notes). The AI transcribes your words and detects emotional tones.
                </li>
                <li>
                  <strong>Document Uploads:</strong> Please note that{' '}
                  <strong>PDF documents are not supported yet</strong>.
                </li>
                <li>
                  <strong>Interactive Memory Prompts:</strong> Combine your uploads with specific
                  questions (e.g., <em>&quot;What do you see in this photo?&quot;</em> or{' '}
                  <em>&quot;Remind me where this was taken&quot;</em>) to guide memory
                  reconstruction.
                </li>
                <li>
                  <strong>Personalized Context:</strong> Set up your patient profile with familiar
                  places, loved ones, and routines to help ReMIND provide accurate, context-aware
                  memory assistance.
                </li>
                <li>
                  <strong>Memory Timelines:</strong> Access your past conversations, media previews,
                  and AI-generated reflections anytime from your dashboard.
                </li>
              </ul>
              <h4>Need Assistance?</h4>
              <p>
                If you encounter any issues, have questions, or would like to provide feedback,
                please contact our support team.
              </p>
              <div className="support-email">xremind.3@gmail.com</div>
              <p className="help-footer-text">Thank you for choosing ReMIND AI.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TermsConditions;
