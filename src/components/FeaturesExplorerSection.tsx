'use client';

import React, { useState, useEffect, useRef } from 'react';
import Reveal from './Reveal';
import { EXPLORER_FEATURES, ExplorerTabKey } from '@/data/dootData';

interface TabVisualConfig {
  bg: string;
  image: string;
  alt: string;
}

const TAB_VISUALS: Record<string, TabVisualConfig> = {
  contacts: {
    bg: '#FDE2E4', // 1. Pastel Rose
    image: '/assets/images/share-qr-step-3.jpg',
    alt: 'Share contact card via QR code',
  },
  teams: {
    bg: '#E2ECE9', // 2. Pastel Mint
    image: '/assets/images/team.jpg',
    alt: 'Team collaboration and shared contacts',
  },
  promises: {
    bg: '#FFF1C9', // 3. Pastel Butter
    image: '/assets/images/handshake.jpg',
    alt: 'Keep promises and track commitments',
  },
  meetings: {
    bg: '#DCEEFB', // 4. Pastel Sky Blue
    image: '/assets/images/map-indira.png',
    alt: 'Meeting locations and map view',
  },
  aiWriter: {
    bg: '#EAE4F2', // 5. Pastel Lavender
    image: '/assets/images/desk.jpg',
    alt: 'AI message writer at workspace desk',
  },
  birthdays: {
    bg: '#FDE4CF', // 6. Pastel Peach
    image: '/assets/images/birthday.jpg',
    alt: 'Automated birthday wish reminders',
  },
};

const FALLBACK_CONFIGS: TabVisualConfig[] = [
  { bg: '#FDE2E4', image: '/assets/images/share-qr-step-3.jpg', alt: 'Share QR step 3' },
  { bg: '#E2ECE9', image: '/assets/images/team.jpg', alt: 'Team collaboration' },
  { bg: '#FFF1C9', image: '/assets/images/handshake.jpg', alt: 'Promises handshake' },
  { bg: '#DCEEFB', image: '/assets/images/map-indra.jpg', alt: 'Meetings and maps' },
  { bg: '#EAE4F2', image: '/assets/images/desk.jpg', alt: 'AI message writer' },
  { bg: '#FDE4CF', image: '/assets/images/birthday.jpg', alt: 'Birthday wishes' },
];

export default function FeaturesExplorerSection() {
  const tabKeys = (Object.keys(EXPLORER_FEATURES) as ExplorerTabKey[]).slice(0, 6);
  const [activeTab, setActiveTab] = useState<ExplorerTabKey>(tabKeys[0]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const getVisualForTab = (key: ExplorerTabKey, index: number): TabVisualConfig => {
    return TAB_VISUALS[key] || FALLBACK_CONFIGS[index % FALLBACK_CONFIGS.length];
  };

  // Automatically highlight the active tab pill as cards stack on scroll
  useEffect(() => {
    const handleScroll = () => {
      const triggerLine = window.innerHeight * 0.35;
      let currentIndex = 0;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentIndex = idx;
        }
      });

      if (tabKeys[currentIndex]) {
        setActiveTab(tabKeys[currentIndex]);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tabKeys]);

  // Clicking a tab smoothly scrolls to that card's stack position
  const scrollToCard = (key: ExplorerTabKey, index: number) => {
    setActiveTab(key);
    const targetCard = cardRefs.current[index];
    if (!targetCard) return;

    const stickyTopOffset = 150 + index * 14;
    const y = targetCard.getBoundingClientRect().top + window.scrollY - stickyTopOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section id="all-features" className="explorer-section-dark">
      <div className="container">
        <Reveal className="section-header-center">
          <div className="eyebrow-pill pill-amber">🧭 COMPLETE PRODUCT EXPLORER</div>
          <h2 className="section-title-light">Every tool to capture, remember, and follow through</h2>
          <p className="section-desc-light">
            Explore the complete suite of relationship memory workflows built into Doot.
          </p>
        </Reveal>

        {/* Sticky 6-Tab Navigation Bar */}
        <div className="sticky-tabs-header">
          <div className="explorer-tabs-dark">
            {tabKeys.map((key, idx) => {
              const isActive = activeTab === key;
              const tabVisual = getVisualForTab(key, idx);

              return (
                <button
                  key={key}
                  type="button"
                  className={`exp-tab-dark ${isActive ? 'active' : ''}`}
                  onClick={() => scrollToCard(key, idx)}
                  style={
                    isActive
                      ? { backgroundColor: tabVisual.bg, color: '#0B0F19', borderColor: tabVisual.bg }
                      : undefined
                  }
                >
                  {EXPLORER_FEATURES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Scroll Stacking Cards */}
        <div className="scroll-stack-container">
          {tabKeys.map((key, index) => {
            const feature = EXPLORER_FEATURES[key];
            const visual = getVisualForTab(key, index);

            // Each subsequent card sticks 14px lower so the top edge of every previous pastel card peeks out
            const stickyTop = 150 + index * 14;

            return (
              <div
                key={key}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="scroll-stack-card"
                style={{
                  backgroundColor: visual.bg,
                  top: `${stickyTop}px`,
                  zIndex: index + 1,
                }}
              >
                <div className="stacked-card-grid">
                  {/* Left: Dynamic Image */}
                  <div className="stacked-card-media">
                    <img
                      src={visual.image}
                      alt={visual.alt}
                      className="stacked-card-img"
                    />
                  </div>

                  {/* Right: Feature Details */}
                  <div className="stacked-card-content">
                    <span className="eyebrow-pill pill-ink">{feature.tag}</span>
                    <h3 className="stacked-card-title">{feature.title}</h3>
                    <p className="stacked-card-desc">{feature.desc}</p>

                    <div className="explorer-bullets">
                      {feature.bullets.map(([heading, detail]) => (
                        <div key={heading} className="exp-bullet-pastel">
                          <strong>{heading}</strong>
                          <p>{detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}