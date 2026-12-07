"use client";
import React, { useState, useEffect, useRef } from 'react';
import Reveal from './Reveal';
import './AiNotetakerSection.css';

type KnownFeatureIconType = 'promises' | 'summary' | 'offline' | 'record';
type FeatureIconType = KnownFeatureIconType | (string & {});


function FeatureIcon({ type }: { type: FeatureIconType }) {
  if (type === 'record') {
    return (
      <span className="anim-badge wave-badge" aria-hidden="true">
        <span className="mini-wave">
          <i />
          <i />
          <i />
          <i />
        </span>
      </span>
    );
  }

  if (type === 'promises') {
    return (
      <span className="anim-badge handshake-badge" aria-hidden="true">
        <span className="handshake-glyph">🤝</span>
      </span>
    );
  }

  if (type === 'summary') {
    return (
      <span className="anim-badge write-badge" aria-hidden="true">
        <span className="writing-glyph">✍️</span>
        <span className="writing-line" />
      </span>
    );
  }

  return (
    <span className="anim-badge offline-badge" aria-hidden="true">
      <span className="offline-glyph">✈️</span>
      <span className="offline-ring" />
    </span>
  );
}

const FEATURES = [
  {
    id: 'record',
    accent: '#fbbf24',
    badge: '01 · IN-ROOM CAPTURE',
    title: 'Record in the room',
    description: 'Built for real-world coffee chats & client lunches with consent-first capture.',
    example: (
      <div className="example-card">
        <div className="example-row">
          <span className="rec-dot" />
          <div>
            <strong>Client Lunch · Anna &amp; Robert</strong>
            <small>Consent verified · Recording in room</small>
          </div>
          <span className="timer-badge">19:42</span>
        </div>
      </div>
    ),
  },
  {
    id: 'promises',
    accent: '#34d399',
    badge: '02 · ACTION TRACKING',
    title: 'Promises found',
    description: 'Automatically separates what you owe from what they owe—linked to contact cards.',
    example: (
      <div className="promises-split">
        <div className="promise-box owe-you">
          <span className="promise-label">YOU OWE (DETECTED)</span>
          <strong>Send Q1 Pilot Quotation</strong>
          <small>Due: Friday, 10:00 AM</small>
          <span className="pill-btn green">Reminder Set ✓</span>
        </div>
        <div className="promise-box owe-them">
          <span className="promise-label">THEY OWE (DETECTED)</span>
          <strong>Share Brand Logo &amp; Specs</strong>
          <small>From: Robert Dsouza</small>
          <span className="pill-btn amber">Nudge Ready →</span>
        </div>
      </div>
    ),
  },
  {
    id: 'summary',
    accent: '#f472b6',
    badge: '03 · INSTANT DISTILLATION',
    title: 'Summary & transcript',
    description: '20-minute chat distilled into crisp, highlighted bullets before you reach your car.',
    example: (
      <div className="example-card">
        <span className="promise-label blue">AI SUMMARY · KEY BULLETS</span>
        <ul className="mini-bullets">
          <li>Harbor Foods expanding to 14 South India hubs in Q1</li>
          <li>Needs custom QR packaging pilot for 45 field reps</li>
          <li>Decision maker Priya Nair joins Friday demo call</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'offline',
    accent: '#c084fc',
    badge: '04 · ZERO-SIGNAL READY',
    title: 'Offline recording',
    description: 'Records reliably in basements, flights, or cafes without signal and syncs when online.',
    example: (
      <div className="example-card">
        <div className="example-row">
          <span className="offline-chip">✈ Offline Mode</span>
          <div>
            <strong>Saved locally (Encrypted)</strong>
            <small>Auto-uploads &amp; summarizes once reconnected</small>
          </div>
          <span className="sync-status">Queued ✓</span>
        </div>
      </div>
    ),
  },
];

// Pair cards 2-by-2 so slide 0 shows first 2 and slide 1 shows next 2
const CARD_SLIDES = [FEATURES.slice(0, 2), FEATURES.slice(2, 4)];

export default function AiNotetakerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const stage = sectionRef.current?.parentElement;
    if (!stage?.classList.contains('ai-scroll-stage')) return;

    let animationFrame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const viewportHeight = Math.max(window.innerHeight, 1);
        const progress = Math.min(
          1,
          Math.max(0, -stage.getBoundingClientRect().top / viewportHeight)
        );

        stage.style.setProperty('--ai-scroll-progress', `${progress}`);
        stage.style.setProperty('--ai-section-shift', `${-100 * progress}vw`);
        stage.style.setProperty('--ai-reveal-inset', `${50 * (1 - progress)}%`);
        stage.style.setProperty('--ai-section-pointer-events', progress >= 1 ? 'none' : 'auto');
        stage.style.setProperty('--ask-section-pointer-events', progress >= 1 ? 'auto' : 'none');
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

  // Autonomous motion carousel: cycles pairs of 2 square cards automatically
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CARD_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={sectionRef} id="ai-notetaker" className="notetaker-section">
      <div className="container two-col">
        {/* LEFT HALF: Compact Meeting Notes Image */}
        <div className="left-img-box">
          <img
            src="/assets/images/AiNotetaker.png"
            alt="Turn Speech Into Text - Meeting Notes"
            className="compact-notetaker-img"
          />
        </div>

        {/* RIGHT HALF: Copy + Auto-Moving 2x2 Square Card Carousel */}
        <Reveal>
          <div className="right-panel">
            <div className="eyebrow-pill">🎙️ FLAGSHIP AI FEATURE</div>
            <h2 className="section-title-light">Talk. Doot takes the notes.</h2>
            <p className="section-desc-light">
              Record an in-person conversation with everyone&apos;s permission. Before you even reach your car, Doot generates a crisp summary, full transcript, and the promises each side made — linked straight to their contact cards.
            </p>

            <div className="carousel-track-window">
              <div
                className="carousel-slider"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {CARD_SLIDES.map((pair, slideIdx) => (
                  <div key={slideIdx} className="carousel-slide">
                    <div className="square-pair-grid">
                      {pair.map((feat) => (
                        <div
                          key={feat.id}
                          className="feature-tile-card square-feature-tile"
                          style={{ borderTop: `3px solid ${feat.accent}` }}
                        >
                          <div className="tile-header">
                            <div className="tile-top-meta">
                              <span className="tile-badge" style={{ color: feat.accent }}>
                                {feat.badge}
                              </span>
                              <FeatureIcon type={feat.id} />
                            </div>
                            <h3>{feat.title}</h3>
                            <p>{feat.description}</p>
                          </div>

                          <div className="tile-example-slot">{feat.example}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="carousel-dots" aria-hidden="true">
              {CARD_SLIDES.map((_, idx) => (
                <span
                  key={idx}
                  className={`c-dot ${idx === activeIndex ? 'active' : ''}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}