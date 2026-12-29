import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiArrowRight,
  FiCamera,
  FiCheckCircle,
  FiHelpCircle,
  FiLock,
  FiMenu,
  FiMessageSquare,
  FiMic,
  FiMoon,
  FiSettings,
  FiShield,
  FiSun,
  FiUsers,
  FiX
} from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import logoLight from '../assets/images/logo-light.png';
import logoDark from '../assets/images/logo-dark.png';
import '../styles/LandingPage.css';

const capabilities = [
  {
    icon: <FiMessageSquare size={22} />,
    accent: 'indigo',
    title: 'Text & Context Reconstruction',
    description:
      'Conversational memory rebuilding powered by intent classification, entity extraction, and Retrieval-Augmented Generation to connect scattered details into clear stories.'
  },
  {
    icon: <FiMic size={22} />,
    accent: 'cyan',
    title: 'Voice & Emotion Understanding',
    description:
      'Upload voice notes. ReMIND analyzes tone and emotional cues, and responds with calm, accessible and personlized audio summary.'
  },
  {
    icon: <FiCamera size={22} />,
    accent: 'violet',
    title: 'Image & Narrative ',
    description:
      'Upload photographs to enhance narrative clarity, and extract context. ReMIND weaves visual cues into the memory reconstruction process.'
  }
];

const steps = [
  {
    number: '01',
    title: 'Share a Memory Clue',
    description:
      'Enter a fragmented thought, upload a familiar photograph (JPG, PNG, WebP), or share a voice note (MP3, WAV, OGG).'
  },
  {
    number: '02',
    title: 'Multimodal Reconstruction',
    description:
      'Specialized text, voice, and vision modules collaborate with your personal profile to restore missing context around the moment.'
  },
  {
    number: '03',
    title: 'Reconnect with Clarity',
    description:
      'Receive a calm, structured reflection and revisit your timeline anytime through a secure, end-to-end encrypted workspace.'
  }
];

const pillars = [
  {
    icon: <FiUsers size={20} />,
    title: 'Personalized Patient Context',
    description:
      'Profiles store familiar names, places, and daily routines so every response feels grounded and meaningful.'
  },
  {
    icon: <FiLock size={20} />,
    title: 'End-to-End Encrypted',
    description:
      'Protected by JWT authentication, Google OAuth, and role-based access control to keep personal memories private.'
  },
  {
    icon: <FiShield size={20} />,
    title: 'Responsible AI Design',
    description:
      'Built as a supportive companion that encourages gentle verification and respects human dignity at every step.'
  }
];

const LandingPage = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navIsDarkSurface = !scrolled || theme === 'dark' || theme === 'default';

  return (
    <div className={`landing-page ${showHelp ? 'landing-blur-active' : ''}`}>
      {/* NAVBAR */}
      <header className={`landing-navbar ${scrolled ? 'scrolled' : 'over-hero'}`}>
        <div className="landing-nav-inner">
          <button
            type="button"
            className="landing-brand"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="ReMIND Home"
          >
            <img
              src={navIsDarkSurface ? logoDark : logoLight}
              alt="ReMIND Logo"
              className="landing-logo-img"
            />
            <span className="landing-logo-text">ReMIND</span>
          </button>

          <nav className="landing-nav-links" aria-label="Primary navigation">
            <button type="button" onClick={() => scrollToSection('overview')}>
              Overview
            </button>
            <button type="button" onClick={() => scrollToSection('capabilities')}>
              Capabilities
            </button>
            <button type="button" onClick={() => scrollToSection('how-it-works')}>
              How It Works
            </button>
            <button type="button" onClick={() => scrollToSection('vision')}>
              Vision
            </button>
          </nav>

          <div className="landing-nav-actions">
            <button
              type="button"
              className="landing-theme-btn"
              onClick={() => navigate('/settings')}
              aria-label="Open Settings"
              title="Settings"
            >
              <FiSettings size={18} />
            </button>

            <button
              type="button"
              className="landing-theme-btn"
              onClick={toggleTheme}
              aria-label={`Switch theme (current: ${theme})`}
              title={`Theme: ${theme}`}
            >
              {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} className="sun-icon" />}
            </button>

            <button type="button" className="landing-btn-ghost" onClick={() => navigate('/login')}>
              Log In
            </button>

            <button
              type="button"
              className="landing-btn-primary"
              onClick={() => navigate('/signup')}
            >
              Get Started
              <FiArrowRight size={15} />
            </button>

            <button
              type="button"
              className="landing-mobile-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="landing-mobile-menu">
            <button type="button" onClick={() => scrollToSection('overview')}>
              Overview
            </button>
            <button type="button" onClick={() => scrollToSection('capabilities')}>
              Capabilities
            </button>
            <button type="button" onClick={() => scrollToSection('how-it-works')}>
              How It Works
            </button>
            <button type="button" onClick={() => scrollToSection('vision')}>
              Vision
            </button>
            <div className="landing-mobile-actions">
              <button
                type="button"
                className="landing-btn-ghost"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/login');
                }}
              >
                Log In
              </button>
              <button
                type="button"
                className="landing-btn-primary"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/signup');
                }}
              >
                Get Started
                <FiArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION WITH VIDEO */}
        <section className="landing-hero">
          <div className="landing-hero-video-wrap" aria-hidden="true">
            <video className="landing-hero-video" autoPlay loop muted playsInline preload="auto">
              <source src="/videos/brain_home_page_video_firefox.mp4" type="video/mp4" />
            </video>
            <div className="landing-hero-overlay" />
            <div className="landing-hero-bottom-fade" />
          </div>

          <div className="landing-container landing-hero-content">
            <div className="landing-hero-copy">
              <span className="landing-eyebrow">
                <span className="landing-eyebrow-dot" />
                Intelligent Memory Reconstruction Platform
              </span>

              <h1 className="landing-hero-title">
                Rebuilding the <span className="landing-gradient-text">connections</span> behind
                every cherished memory.
              </h1>

              <p className="landing-hero-subtitle">
                ReMIND brings together text, voice, and photography to help individuals living with
                memory loss rediscover context, comfort, and continuity, beyond simple reminders.
              </p>

              <div className="landing-hero-ctas">
                <button
                  type="button"
                  className="landing-btn-hero-primary"
                  onClick={() => navigate('/signup')}
                >
                  Start Reconstructing
                  <FiArrowRight size={17} />
                </button>
                <button
                  type="button"
                  className="landing-btn-hero-secondary"
                  onClick={() => scrollToSection('how-it-works')}
                >
                  See How It Works
                </button>
              </div>

              <div className="landing-hero-meta">
                <span>
                  <FiCheckCircle size={15} /> Multimodal AI: Text, Voice &amp; Image
                </span>
                <span>
                  <FiCheckCircle size={15} /> End-to-End Encrypted
                </span>
                <span>
                  <FiCheckCircle size={15} /> Built at UCP, Lahore
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* OVERVIEW / PROBLEM & SOLUTION */}
        <section id="overview" className="landing-section">
          <div className="landing-container">
            <div className="landing-overview-grid">
              <div className="landing-overview-text">
                <span className="landing-section-label">Why ReMIND Exists</span>
                <h2 className="landing-section-title">
                  Reminders track schedules. <br />
                  <span className="landing-accent-text">ReMIND restores meaning.</span>
                </h2>
                <p className="landing-section-desc">
                  Memory-related conditions such as Alzheimer&apos;s Disease and Dementia affect
                  millions of lives, gradually eroding the context around loved ones, places, and
                  milestones. Most digital tools stop at alarms and checklists.
                </p>
                <p className="landing-section-desc">
                  ReMIND takes a gentler, deeper approach by combining conversational intelligence,
                  audio understanding, and visual restoration in one unified companion that helps
                  rebuild the story around every moment.
                </p>
              </div>

              <div className="landing-comparison-card">
                <div className="landing-compare-row muted">
                  <span className="compare-badge">Traditional Apps</span>
                  <p>
                    Alerts, static notes, and calendar checklists that tell you <em>what</em> to do.
                  </p>
                </div>
                <div className="landing-compare-divider" />
                <div className="landing-compare-row active">
                  <span className="compare-badge highlight">ReMIND Platform</span>
                  <p>
                    Context-aware reconstruction from conversations, voice notes, and photographs
                    that helps you reconnect with <em>who</em>, <em>where</em>, and <em>why</em>.
                  </p>
                </div>
                <div className="landing-stat-row">
                  <div>
                    <strong>3</strong>
                    <span>AI Modalities</span>
                  </div>
                  <div>
                    <strong>1</strong>
                    <span>Unified Workspace</span>
                  </div>
                  <div>
                    <strong>24/7</strong>
                    <span>Accessible Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MULTIMODAL CAPABILITIES */}
        <section id="capabilities" className="landing-section landing-section-alt">
          <div className="landing-container">
            <div className="landing-section-header centered">
              <span className="landing-section-label">Core Capabilities</span>
              <h2 className="landing-section-title">
                Three intelligent senses, one gentle experience
              </h2>
              <p className="landing-section-desc">
                Every memory arrives differently. ReMIND processes text, voice, and photographs
                together so no clue gets left behind.
              </p>
            </div>

            <div className="landing-cards-grid">
              {capabilities.map((item) => (
                <article key={item.title} className="landing-feature-card">
                  <div className={`landing-feature-icon ${item.accent}`}>{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="landing-pillars-grid">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="landing-pillar">
                  <div className="landing-pillar-icon">{pillar.icon}</div>
                  <div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="landing-section">
          <div className="landing-container">
            <div className="landing-section-header centered">
              <span className="landing-section-label">How It Works</span>
              <h2 className="landing-section-title">From a faint spark to a clearer picture</h2>
              <p className="landing-section-desc">
                Designed to stay calm, uncluttered, and easy to navigate for users and caregivers
                alike.
              </p>
            </div>

            <div className="landing-steps-grid">
              {steps.map((step) => (
                <div key={step.number} className="landing-step-card">
                  <span className="landing-step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VISION & RESEARCH */}
        <section id="vision" className="landing-section landing-vision-section">
          <div className="landing-container">
            <div className="landing-vision-card">
              <div className="landing-vision-content">
                <span className="landing-section-label light">Vision &amp; Impact</span>
                <h2 className="landing-vision-title">
                  Technology crafted with empathy for human well-being.
                </h2>
                <p>
                  Developed as a Final Year Project at the{' '}
                  <strong>University of Central Punjab (UCP), Lahore</strong>, ReMIND explores how
                  practical multimodal AI can support cognitive healthcare, assisted living, and
                  personal memory preservation.
                </p>
              </div>

              <div className="landing-vision-cta-box">
                <h3>Ready to explore ReMIND?</h3>
                <p>Sign in to continue your journey or create a new account in moments.</p>
                <div className="landing-vision-buttons">
                  <button
                    type="button"
                    className="landing-btn-hero-primary full"
                    onClick={() => navigate('/signup')}
                  >
                    Create Free Account
                    <FiArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="landing-btn-hero-secondary full"
                    onClick={() => navigate('/login')}
                  >
                    Log In to Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="landing-footer-grid">
            <div className="landing-footer-brand">
              <div className="landing-footer-logo">
                <img
                  src={theme === 'light' ? logoLight : logoDark}
                  alt="ReMIND Logo"
                  className="landing-footer-logo-img"
                />
                <span>ReMIND™</span>
              </div>
              <p>
                An intelligent memory reconstruction platform helping individuals preserve,
                understand, and reconnect with meaningful life experiences.
              </p>
            </div>

            <div className="landing-footer-col">
              <h4>Explore</h4>
              <ul>
                <li>
                  <button type="button" onClick={() => scrollToSection('overview')}>
                    Overview
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('capabilities')}>
                    Capabilities
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('how-it-works')}>
                    How It Works
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('vision')}>
                    Vision &amp; Impact
                  </button>
                </li>
              </ul>
            </div>

            <div className="landing-footer-col">
              <h4>Platform</h4>
              <ul>
                <li>
                  <Link to="/signup">Get Started</Link>
                </li>
                <li>
                  <Link to="/login">Log In</Link>
                </li>
                <li>
                  <Link to="/settings">Settings</Link>
                </li>
                <li>
                  <button type="button" onClick={() => setShowHelp(true)}>
                    Need Help?
                  </button>
                </li>
              </ul>
            </div>

            <div className="landing-footer-col">
              <h4>Legal &amp; Support</h4>
              <ul>
                <li>
                  <Link to="/terms" className="footer-terms-link">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <a href="mailto:xremind.3@gmail.com">xremind.3@gmail.com</a>
                </li>
                <li>
                  <span className="footer-static-note">UCP, Lahore • FYP</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="landing-footer-bottom">
            <p>© {new Date().getFullYear()} ReMIND™. All rights reserved.</p>
            <div className="landing-footer-bottom-links">
              <Link to="/terms">Terms &amp; Conditions</Link>
              <span>•</span>
              <button type="button" onClick={() => setShowHelp(true)}>
                <FiHelpCircle size={14} /> Support
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* HELP MODAL */}
      {showHelp && (
        <div className="landing-help-overlay" onClick={() => setShowHelp(false)}>
          <div className="landing-help-modal" onClick={(e) => e.stopPropagation()}>
            <div className="landing-help-header">
              <h3>Welcome to ReMIND AI</h3>
              <button
                type="button"
                className="landing-help-close"
                onClick={() => setShowHelp(false)}
                aria-label="Close help dialog"
              >
                ×
              </button>
            </div>
            <div className="landing-help-body">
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
              <div className="landing-support-email">xremind.3@gmail.com</div>
              <p className="landing-help-footer-text">Thank you for choosing ReMIND AI.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
