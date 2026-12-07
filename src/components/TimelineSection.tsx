'use client';

import React, { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { TIMELINE_MOMENTS } from '@/data/dootData';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export default function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying || TIMELINE_MOMENTS.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % TIMELINE_MOMENTS.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPlaying]);

  const getOffset = (index: number) => {
    const rawOffset = index - activeIndex;
    const midpoint = TIMELINE_MOMENTS.length / 2;

    if (rawOffset > midpoint) return rawOffset - TIMELINE_MOMENTS.length;
    if (rawOffset < -midpoint) return rawOffset + TIMELINE_MOMENTS.length;
    return rawOffset;
  };

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + TIMELINE_MOMENTS.length) % TIMELINE_MOMENTS.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % TIMELINE_MOMENTS.length);
  };

  return (
    <section id="day-timeline" className="timeline-section">
      <div className="container">
        <Reveal className="section-header-center">
          <div className="eyebrow-pill pill-dark-emerald">⏱️ FROM HELLO TO FOLLOW-THROUGH</div>
          <h2 className="section-title-light">A day with Doot</h2>
          <p className="section-desc-light">
            Tap any moment to see how one working day fits together effortlessly.
          </p>
        </Reveal>

        <Reveal className="timeline-carousel-reveal">
          <div className="timeline-carousel" aria-label="A day with Doot timeline cards">
            {TIMELINE_MOMENTS.map((moment, idx) => {
              const offset = getOffset(idx);
              const positionClass = offset === 0
                ? 'is-active'
                : offset === -1
                  ? 'is-previous'
                  : offset === 1
                    ? 'is-next'
                    : 'is-hidden';

              return (
                <button
                  key={moment.time}
                  type="button"
                  className={`timeline-moment-card ${positionClass}`}
                  style={{ '--card-offset': offset } as React.CSSProperties}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${moment.time}: ${moment.title}`}
                  aria-pressed={offset === 0}
                  tabIndex={Math.abs(offset) <= 1 ? 0 : -1}
                >
                  <img className="timeline-moment-image" src={moment.image} alt={moment.imageAlt} />
                  <div className="timeline-moment-content">
                    <span className="moment-time">{moment.time}</span>
                    <h3 style={{ color: moment.titleColor }}>{moment.title}</h3>
                    <p>{moment.description}</p>
                    <span className="timeline-card-count">
                      {String(idx + 1).padStart(2, '0')} / {String(TIMELINE_MOMENTS.length).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="timeline-carousel-controls">
            <button type="button" className="timeline-nav-button" onClick={showPrevious} aria-label="Previous timeline moment">
              <ChevronLeft size={20} />
            </button>
            <div className="timeline-carousel-dots" role="tablist" aria-label="Choose timeline moment">
              {TIMELINE_MOMENTS.map((moment, idx) => (
                <button
                  key={moment.time}
                  type="button"
                  className={`timeline-carousel-dot ${activeIndex === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${moment.title}`}
                  aria-selected={activeIndex === idx}
                  role="tab"
                />
              ))}
            </div>
            <button
              type="button"
              className="timeline-nav-button"
              onClick={() => setIsPlaying((playing) => !playing)}
              aria-label={isPlaying ? 'Pause timeline autoplay' : 'Play timeline autoplay'}
              aria-pressed={isPlaying}
              title={isPlaying ? 'Pause autoplay' : 'Play autoplay'}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button type="button" className="timeline-nav-button" onClick={showNext} aria-label="Next timeline moment">
              <ChevronRight size={20} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
