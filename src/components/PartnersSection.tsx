'use client';

import React, { useEffect, useRef } from 'react';
import Reveal from './Reveal';
import { PARTNERS } from '@/data/dootData';

export default function PartnersSection() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!PARTNERS.length) return;

    let animationFrameId = 0;

    const updateWavePositions = (now: number) => {
      const waveAmplitude = window.innerWidth < 768
        ? Math.min(24, window.innerWidth * 0.06)
        : Math.min(75, window.innerWidth * 0.05);

      itemRefs.current.slice(0, PARTNERS.length).forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const progress = centerX / Math.max(window.innerWidth, 1);
        const waveY = Math.sin(progress * Math.PI * 2 + now * 0.0015) * waveAmplitude;
        el.style.transform = `translate3d(0, ${waveY.toFixed(2)}px, 0)`;
      });

      animationFrameId = requestAnimationFrame(updateWavePositions);
    };

    animationFrameId = requestAnimationFrame(updateWavePositions);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="partners-section">
      <div className="container">
        <Reveal className="partners-header">
          <p>ECOSYSTEM &amp; INTEGRATIONS</p>
          <h2>Your contacts, synced where your team already works</h2>
        </Reveal>
      </div>

      <div className="partners-wave-stage">
        <div className="partners-marquee-track">
          {PARTNERS.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="partner-badge-item"
              title={`${partner.name} — ${partner.tagline}`}
            >
              <div className="partner-circle-badge">
                <img
                  src={partner.logo}
                  alt={partner.alt || partner.name}
                  className="partner-circle-img"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}