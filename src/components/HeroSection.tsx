
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Reveal from './Reveal';
import { ROLES, RoleKey } from '@/data/dootData';

import {
  QrCode,
  ScanLine,
  Mic,
  Clock,
  Sparkles,
  Check,
  ArrowUpRight,
  CalendarDays,
  MessageCircle,
  Users,
  Send,
  Pause,
  Play,
} from 'lucide-react';

const FEATURES = [
  {
    id: 'share',
    number: '01',
    title: 'Share by QR or tap',
    subtitle: 'Your identity, one simple tap.',
    description: 'Share your digital business card instantly.',
    icon: QrCode,
    image: '',
    notification: 'Card shared successfully',
    notificationSub: 'Anna received your contact',
    color: '#F59E0B',
    action: 'View digital card',
  },
  {
    id: 'scan',
    number: '02',
    title: 'Scan paper cards',
    subtitle: 'Turn every introduction into a contact.',
    description: 'Capture business cards and save contact details.',
    icon: ScanLine,
    image: '/assets/images/handshake.jpg',
    notification: 'New contact captured',
    notificationSub: 'Contact details saved',
    color: '#2563EB',
    action: 'Contact saved',
  },
  {
    id: 'notes',
    number: '03',
    title: 'AI Notetaker',
    subtitle: 'Never lose a conversation.',
    description: 'Turn meetings into meaningful notes and insights.',
    icon: Mic,
    image: '/assets/images/event.jpg',
    notification: 'Meeting notes ready',
    notificationSub: '3 key insights extracted',
    color: '#8B5CF6',
    action: 'View AI notes',
  },
  {
    id: 'followups',
    number: '04',
    title: 'Follow-ups',
    subtitle: 'Remember what matters.',
    description: 'Keep track of promises, reminders and meetings.',
    icon: Clock,
    image: '/assets/images/cafe.jpg',
    notification: 'Follow-up reminder',
    notificationSub: 'Coffee with Alex · Tomorrow',
    color: '#0D9488',
    action: 'Reminder created',
  },
  {
    id: 'ai',
    number: '05',
    title: 'Ask AI',
    subtitle: 'Your relationship memory, searchable.',
    description: 'Ask questions and rediscover important details.',
    icon: Sparkles,
    image: '/assets/images/team.jpg',
    notification: 'AI found your answer',
    notificationSub: 'Based on your last meeting',
    color: '#D97706',
    action: 'Ask Doot AI',
  },
];


const coverImages: Record<string, string> = {
  share: '/assets/images/handshake.jpg',
  scan: '/assets/images/team.jpg',
  notes: '/assets/images/event.jpg',
  followups: '/assets/images/cafe.jpg',
  ai: '/assets/images/team.jpg',
};


export default function HeroSection() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const [activeRole, setActiveRole] = useState<RoleKey>('founder');
  const [activeFeature, setActiveFeature] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentRole = ROLES[activeRole];
  const currentFeature = FEATURES[activeFeature];
  const FeatureIcon = currentFeature.icon;

  useEffect(() => {
    const stage = heroSectionRef.current?.parentElement;
    if (!stage?.classList.contains('hero-scroll-stage')) return;

    let animationFrame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const viewportHeight = Math.max(window.innerHeight, 1);
        const progress = viewportHeight > 0
          ? Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / viewportHeight))
          : 0;

        stage.style.setProperty('--hero-left-shift', `${-100 * progress}vw`);
        stage.style.setProperty('--hero-right-shift', `${100 * progress}vw`);
        stage.style.setProperty('--hero-reveal-inset', `${50 * (1 - progress)}%`);
        stage.style.setProperty('--hero-shell-opacity', `${1 - progress}`);
        stage.style.setProperty(
          '--hero-shell-pointer-events',
          progress >= 1 ? 'none' : 'auto'
        );
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const profileImage =
  activeRole === 'founder'
    ? '/assets/images/ravi.jpg'
    : '/assets/images/sana.jpg';

const coverImage =
  coverImages[currentFeature.id] || '/assets/images/event.jpg';

  // Automatically demonstrate all five features.
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveFeature((previous) => (previous + 1) % FEATURES.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [isPaused]);

  const selectFeature = (index: number) => {
    setActiveFeature(index);
  };

  return (
    <section ref={heroSectionRef} className="hero-section">
      <div className="container hero-grid">

        {/* LEFT CONTENT */}
        <Reveal>
          <div className="eyebrow-pill pill-amber">
            ✦ DIGITAL BUSINESS CARDS, REMEMBERED
          </div>

          <h1 className="hero-title">
            Meet once.
            <span>Stay remembered.</span>
          </h1>

          <p className="hero-sub">
            Doot is your digital business card and your relationship memory.
            Share in a tap, capture every contact, and keep every promise,
            meeting, and birthday.
          </p>

         {/* FEATURE NAVIGATION */}
          <div className="feature-timeline">

            <div className="timeline-header">
              <div>
                <span>EXPLORE DOOT</span>
                <strong>One app. Five powerful features.</strong>
              </div>

              <button
                type="button"
                className="autoplay-toggle"
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? 'Play animation' : 'Pause animation'}
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            </div>

            <div className="timeline-items">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <button
                    type="button"
                    key={feature.id}
                    className={`timeline-item ${activeFeature === index ? 'active' : ''}`}
                    onClick={() => selectFeature(index)}
                    aria-label={`Show ${feature.title}`}
                    aria-pressed={activeFeature === index}
                  >
                    <span className="timeline-icon">
                      <Icon size={16} />
                    </span>
                    <span className="timeline-label">{feature.title}</span>
                    {activeFeature === index && (
                      <span className="timeline-progress" />
                    )}
                  </button>
                );
              })}
            </div>

          </div>

          <div className="avatar-proof">
            <div className="avatar-stack">
              <Image src="/assets/images/asha.jpg" alt="Asha" width={36} height={36} />
              <Image src="/assets/images/arjun.jpg" alt="Arjun" width={36} height={36} />
              <Image src="/assets/images/priya.jpg" alt="Priya" width={36} height={36} />
              <Image src="/assets/images/meera.jpg" alt="Meera" width={36} height={36} />
              <Image src="/assets/images/karan.jpg" alt="Karan" width={36} height={36} />
            </div>

            <span>
              Every person you meet, remembered with context.
            </span>
          </div>

          <div className="hero-cta-group">
            <a href="#why-doot" className="btn btn-amber">
              See it work →
            </a>
            <a href="#pricing" className="btn btn-ink">
              Create your card in 2 mins
            </a>
          </div>
        </Reveal>

        {/* RIGHT: INTERACTIVE APP PREVIEW */}
        <Reveal className="hero-stage">

          <div className="hero-stage-top">
            <div className="role-switcher" aria-label="Switch active card role">
              {(['founder', 'speaker'] as RoleKey[]).map((roleKey) => (
                <button
                  key={roleKey}
                  type="button"
                  className={`role-btn ${activeRole === roleKey ? 'active' : ''}`}
                  onClick={() => setActiveRole(roleKey)}
                >
                  {ROLES[roleKey].label}
                </button>
              ))}
            </div>

            <span className="tap-hint">Tap to switch roles</span>
          </div>

          <div
            className="phone-scene"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >

            {/* Decorative background */}
            <div className="phone-orbit orbit-one" />
            <div className="phone-orbit orbit-two" />
            <div className="phone-glow" />

            {/* LEFT FLOATING NOTIFICATION */}
            <div className="floating-notification notification-captured">
              <div
                className="notification-icon"
                style={{ background: currentFeature.color }}
              >
                <Check size={17} color="#fff" />
              </div>
              <div>
                <strong>{currentFeature.notification}</strong>
                <span>{currentFeature.notificationSub}</span>
              </div>
            </div>

            {/* RIGHT FLOATING NOTIFICATION */}
            <div className="floating-notification notification-right">
              <div className="notification-ai-icon">
                <Sparkles size={18} />
              </div>
              <div>
                <strong>{currentFeature.title}</strong>
                <span>{currentFeature.action}</span>
              </div>
            </div>

            <div className="phone-3d-wrapper">
              <div className="phone-device">
                <div className="phone-screen">
                  <div className="demo-window-chrome" aria-hidden="true">
                    <div className="demo-window-controls">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="demo-window-tab">
                      <Sparkles size={13} />
                      <span>Doot app preview</span>
                    </div>
                    <span className="demo-window-domain">doot.app</span>
                  </div>

                  <div className="phone-brand">
                    <div className="phone-brand-identity">
                      <Image
                        src="/assets/images/doot-icon.png"
                        alt="Doot icon"
                        width={34}
                        height={34}
                        className="doot-icon"
                      />
                      <span className="doot-logo">doot.</span>
                    </div>
                    <span className="phone-brand-tag">YOUR NETWORK, REMEMBERED</span>
                  </div>

                  {/* USER CARD HEADER */}
                  
{/* USER CARD HEADER */}

<div className="phone-profile-card">

  {/* Dynamic feature cover */}
  <div className="phone-cover">

    <Image
      key={coverImage}
      src={coverImage}
      alt={`${currentFeature.title} cover`}
      fill
      sizes="(max-width: 600px) 100vw, 520px"
      className="phone-cover-image"
      priority
    />

    <div className="phone-cover-overlay" />

    <div className="cover-decoration cover-decoration-one" />
    <div className="cover-decoration cover-decoration-two" />

    {/* Real profile avatar */}
    <div className="profile-avatar">
      <Image
        src={profileImage}
        alt={activeRole === 'founder' ? 'Mathew' : 'Sarah Williams'}
        fill
        sizes="64px"
        className="profile-avatar-image"
        priority
      />
    </div>

  </div>

  {/* Profile details */}
  <div className="profile-information">

    <strong>
      {activeRole === 'founder'
        ? 'Mathew'
        : 'Sarah Williams'}
    </strong>

    <span>
      {activeRole === 'founder'
        ? 'FOUNDER & ENTREPRENEUR'
        : 'SPEAKER & CONSULTANT'}
    </span>

    <small>
      Connecting people. Creating impact.
    </small>

  </div>

  {/* Profile statistics */}
  <div className="profile-stats">
    <div>
      <Users size={13} />
      <span>My network</span>
    </div>

    <div>
      <CalendarDays size={13} />
      <span>Meetings</span>
    </div>
  </div>

</div>

                  {/* FEATURE DEMO */}
                  <div className="phone-feature-area" key={currentFeature.id}>

                    <div className="phone-feature-heading">
                      <div
                        className="feature-icon-box"
                        style={{
                          background: `${currentFeature.color}18`,
                          color: currentFeature.color,
                        }}
                      >
                        <FeatureIcon size={17} />
                      </div>

                      <div>
                        <span>DOOT FEATURE {currentFeature.number}</span>
                        <strong>{currentFeature.title}</strong>
                      </div>
                    </div>

                    <div className={`feature-demo-content demo-${currentFeature.id}`}>

                      {/* Optional photo from your existing image assets */}
                      {currentFeature.image && (
                        <div className="feature-demo-image">
                          <Image
                            src={currentFeature.image}
                            alt={currentFeature.title}
                            fill
                            sizes="(max-width: 600px) 100vw, 520px"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      )}

                      {/* QR SHARE */}
                      {currentFeature.id === 'share' && (
                        <div className="demo-qr">
                          <div className="qr-grid">
                            <div className="qr-corner qr-top-left" />
                            <div className="qr-corner qr-top-right" />
                            <div className="qr-corner qr-bottom-left" />
                            <div className="qr-pattern" />
                          </div>
                          <span>Scan to connect with Anna</span>
                        </div>
                      )}

                      {/* PAPER CARD SCAN */}
                      {currentFeature.id === 'scan' && (
                        <div className="demo-scan">
                          <div className="scan-line" />
                          <div className="scan-card-content">
                            <span>BUSINESS CARD</span>
                            <strong>Alex Morgan</strong>
                            <small>Marketing Director</small>
                            <small>alex@company.com</small>
                          </div>
                          <div className="scan-success">
                            <Check size={13} /> Contact extracted
                          </div>
                        </div>
                      )}

                      {/* AI NOTES */}
                      {currentFeature.id === 'notes' && (
                        <div className="demo-notes">
                          <div className="recording-indicator">
                            <span className="recording-dot" />
                            Meeting recorded
                            <span>02:34</span>
                          </div>
                          <div className="sound-wave">
                            {Array.from({ length: 24 }).map((_, i) => (
                              <span key={i} style={{ '--bar': `${15 + ((i * 17) % 30)}px` } as React.CSSProperties} />
                            ))}
                          </div>
                          <div className="notes-result">
                            <Sparkles size={14} />
                            <strong>AI Meeting Summary</strong>
                            <span>• Discussed new partnership</span>
                            <span>• Shared project timeline</span>
                            <span>• Agreed on next steps</span>
                          </div>
                        </div>
                      )}

                      {/* FOLLOW UP */}
                      {currentFeature.id === 'followups' && (
                        <div className="demo-followup">
                          <div className="followup-date">
                            <CalendarDays size={18} />
                            <div>
                              <strong>Tomorrow, 10:30 AM</strong>
                              <span>Upcoming reminder</span>
                            </div>
                          </div>
                          <div className="followup-contact">
                            <div className="mini-avatar">A</div>
                            <div>
                              <strong>Coffee with Alex</strong>
                              <span>Discuss partnership proposal</span>
                            </div>
                          </div>
                          <div className="followup-status">
                            <Check size={12} /> Reminder saved
                          </div>
                        </div>
                      )}

                      {/* ASK AI */}
                      {currentFeature.id === 'ai' && (
                        <div className="demo-ask-ai">
                          <div className="ai-question">
                            <MessageCircle size={13} />
                            What did I discuss with Alex?
                          </div>
                          <div className="ai-answer">
                            <Sparkles size={15} />
                            <strong>Here's what I remember...</strong>
                            <p>
                              You discussed a potential partnership and agreed
                              to share the proposal this week.
                            </p>
                          </div>
                          <div className="ai-input">
                            <span>Ask anything...</span>
                            <Send size={13} />
                          </div>
                        </div>
                      )}

                    </div>

                    <p className="phone-feature-caption">
                      {currentFeature.description}
                    </p>

                  </div>

                  <div className="phone-bottom-nav">
                    <span><Users size={15} /> Network</span>
                    <span><QrCode size={15} /> Share</span>
                    <span><Sparkles size={15} /> AI</span>
                    <span><Clock size={15} /> Remind</span>
                  </div>

                </div>
              </div>
            </div>

          </div>


        </Reveal>
      </div>
    </section>
  );
}
