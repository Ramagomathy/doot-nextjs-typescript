'use client';

import React, { useState } from 'react';
import Reveal from './Reveal';
import {
  IdCard,
  ScanLine,
  Brain,
  CalendarClock,
  FileWarning,
  Keyboard,
  HelpCircle,
  BellOff,
} from 'lucide-react';

export default function WhyDootSection() {
  const [withDoot, setWithDoot] = useState<boolean>(true);
  const [activePillar, setActivePillar] = useState<number | null>(null);

  const pillars = [
    {
      badge: 'Pillar 01',
      colorClass: 'pillar-card--pink',
      withIcon: <IdCard size={30} strokeWidth={2.2} />,
      withoutIcon: <FileWarning size={30} strokeWidth={2.2} />,
      withTitle: 'One card, always current',
      withoutTitle: 'Static paper cards expire',
      withDesc: 'Change your number once; everyone sees it.',
      withoutDesc: 'Change jobs or phone numbers and old paper cards go dead.',
      withExample:
        'Update your new phone number once—every expo contact sees the live update.',
      withoutExample:
        '30 printed cards in a drawer with outdated numbers and bounced emails.',
    },
    {
      badge: 'Pillar 02',
      colorClass: 'pillar-card--yellow',
      withIcon: <ScanLine size={30} strokeWidth={2.2} />,
      withoutIcon: <Keyboard size={30} strokeWidth={2.2} />,
      withTitle: 'Nothing to type',
      withoutTitle: 'Manual entry & lost cards',
      withDesc: 'Scan a card or QR and save in a moment.',
      withoutDesc: 'Stacks of loose cards sit in your bag waiting to be typed.',
      withExample:
        'Skip typing 30 paper cards after the event—save details in seconds.',
      withoutExample:
        'Half the stack never gets entered into your phone after the expo.',
    },
    {
      badge: 'Pillar 03',
      colorClass: 'pillar-card--blue',
      withIcon: <Brain size={30} strokeWidth={2.2} />,
      withoutIcon: <HelpCircle size={30} strokeWidth={2.2} />,
      withTitle: 'Context kept',
      withoutTitle: 'Names without a story',
      withDesc: 'Where you met, what was said, who promised what.',
      withoutDesc: 'A week later you cannot match a name to a face or promise.',
      withExample:
        'Robert Dsouza — met at expo, wants demo; Priya Nair — brochure promised.',
      withoutExample:
        '"Who was from Harbor Foods?" & "I\'ll send it Monday" promises forgotten.',
    },
    {
      badge: 'Pillar 04',
      colorClass: 'pillar-card--green',
      withIcon: <CalendarClock size={30} strokeWidth={2.2} />,
      withoutIcon: <BellOff size={30} strokeWidth={2.2} />,
      withTitle: 'Reminded in time',
      withoutTitle: 'Zero follow-up reminders',
      withDesc: 'Follow-ups, meetings, and birthdays come to you.',
      withoutDesc: 'No nudges means warm leads quietly go cold.',
      withExample:
        'Follow up with Robert today, brochure due tomorrow, Meet Fri at 11:00 AM.',
      withoutExample:
        'Missed follow-up windows and cold leads with no scheduled next step.',
    },
  ];

  return (
    <section id="why-doot" className="why-section">
      <div className="container two-col">
        <Reveal>
          <div className="eyebrow-pill pill-dark-emerald">● WHY DOOT</div>
          <h2 className="section-title-light">
            {withDoot
              ? 'One place for every person, context, and next step.'
              : 'Cards get lost. Relationships go quiet.'}
          </h2>
          <p className="section-desc-light">
            {withDoot
              ? 'After an expo or meeting, Doot automatically links who you met, what you discussed, and when to follow up—so no warm lead slips away.'
              : 'A week after an event you have a stack of paper, a few names you cannot place, and promises you have forgotten.'}
          </p>

          <div
            className="toggle-bar"
            role="tablist"
            aria-label="Compare Without Doot and With Doot"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!withDoot}
              className={`toggle-btn ${!withDoot ? 'active-without' : ''}`}
              onClick={() => setWithDoot(false)}
            >
              Without Doot
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={withDoot}
              className={`toggle-btn ${withDoot ? 'active-with' : ''}`}
              onClick={() => setWithDoot(true)}
            >
              With Doot
            </button>
          </div>

          <div className="pillars-mini">
            {pillars.map((pillar, idx) => {
              const isFocused = activePillar === idx;
              return (
                <div
                  key={pillar.badge}
                  onClick={() => setActivePillar(isFocused ? null : idx)}
                  className={`pillar-box ${pillar.colorClass} ${
                    isFocused ? 'is-focused' : ''
                  }`}
                >
                  <div className="pillar-header">
                    <div className="pillar-icon-wrap">
                      {withDoot ? pillar.withIcon : pillar.withoutIcon}
                    </div>
                    <div className="pillar-titles">
                      <span className="pillar-badge">
                        {pillar.badge} · {withDoot ? 'With Doot' : 'Without Doot'}
                      </span>
                      <strong>
                        {withDoot ? pillar.withTitle : pillar.withoutTitle}
                      </strong>
                    </div>
                  </div>

                  <p className="pillar-desc">
                    {withDoot ? pillar.withDesc : pillar.withoutDesc}
                  </p>

                  <div className="pillar-example">
                    <span>{withDoot ? 'With Doot:' : 'Without Doot:'}</span>
                    {withDoot ? pillar.withExample : pillar.withoutExample}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal>
          <div className="why-visual-stack">
            <div className="why-comparison-images">
              <div
                onClick={() => setWithDoot(false)}
                className={`why-image-card without-card ${
                  !withDoot ? 'is-selected' : 'is-dimmed'
                }`}
                style={{ cursor: 'pointer' }}
              >
                <div className="why-image-label">
                  <span className="why-status-dot without-dot" />
                  WITHOUT DOOT
                </div>

                <img
                  src="/assets/images/without-doot.jpg"
                  alt="Traditional networking with scattered business cards"
                />
              </div>

              <div
                onClick={() => setWithDoot(true)}
                className={`why-image-card with-card ${
                  withDoot ? 'is-selected' : 'is-dimmed'
                }`}
                style={{ cursor: 'pointer' }}
              >
                <div className="why-image-label">
                  <span className="why-status-dot with-dot" />
                  WITH DOOT
                </div>

                <img
                  src="/assets/images/with-doot.jpg"
                  alt="Organized networking with Doot"
                />
              </div>
            </div>

            <div className="why-detailed-visual">
              <img
                src="/assets/images/why-doot-visual.svg"
                alt="Doot relationship memory dashboard showing saved contacts, meeting context and follow-up reminders"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}