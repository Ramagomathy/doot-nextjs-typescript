'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Reveal from './Reveal';
import { ASK_DATABASE, AskQueryKey } from '@/data/dootData';

interface DraftConfig {
  recipient: string;
  channel: string;
  reminderTitle: string;
  reminderDue: string;
  message: string;
}

interface NudgeItem {
  id: string;
  accentColor: string;
  badge: string;
  title: string;
  timeLabel: string;
  scheduleLabel: string;
  detailBody: string;
  recipient: string;
  channel: string;
  draftText: string;
}

const DRAFTS_BY_KEY: Record<AskQueryKey, DraftConfig> = {
  demo: {
    recipient: 'Robert Dsouza',
    channel: 'WhatsApp / Email',
    reminderTitle: 'Send Q1 Pilot Pricing Deck',
    reminderDue: 'Friday · 10:00 AM',
    message:
      'Hi Robert, great catching up at the expo! Sharing our Q1 pilot pricing deck and next steps as promised.',
  },
  kitebridge: {
    recipient: 'Priya Nair',
    channel: 'Email',
    reminderTitle: 'Follow up on Kitebridge brochure & deck',
    reminderDue: 'Monday · 9:00 AM',
    message:
      'Hi Priya, following up with the Kitebridge brochure and pricing overview—happy to walk through it whenever convenient.',
  },
  designer: {
    recipient: 'Maria / Design Referral',
    channel: 'WhatsApp',
    reminderTitle: 'Share designer intro & availability',
    reminderDue: 'Tomorrow · 11:30 AM',
    message:
      'Hey! Quick note—I have a strong designer recommendation with Q1 availability if you are still looking.',
  },
  reconnect: {
    recipient: 'Nina Thomas',
    channel: 'Message',
    reminderTitle: 'Warm reconnect after 48 days quiet',
    reminderDue: 'Today · 4:00 PM',
    message:
      'Hi Nina, it has been a little while! Hope things are going well—would love to catch up briefly this week.',
  },
};

function buildNudgesForKey(key: AskQueryKey): NudgeItem[] {
  const base = ASK_DATABASE[key];
  const draft = DRAFTS_BY_KEY[key];

  return [
    {
      id: `${key}-nudge-1`,
      accentColor: '#34D399',
      badge: 'NUDGE 01 · PROMISE DUE',
      title: draft.reminderTitle,
      timeLabel: draft.reminderDue,
      scheduleLabel: `To: ${draft.recipient}`,
      detailBody: `Follow up with ${draft.recipient} (${base.person}) — ${base.action}`,
      recipient: draft.recipient,
      channel: draft.channel,
      draftText: draft.message,
    },
    {
      id: `${key}-nudge-2`,
      accentColor: '#60A5FA',
      badge: 'NUDGE 02 · MEETING MEMORY',
      title: `Context · ${base.person}`,
      timeLabel: 'Today · 2:00 PM',
      scheduleLabel: 'From private notes',
      detailBody: base.reason,
      recipient: draft.recipient,
      channel: draft.channel,
      draftText: `Hi ${draft.recipient.split(' ')[0]}, quick follow-up from our recent chat—happy to share details whenever you have a minute.`,
    },
    {
      id: `${key}-nudge-3`,
      accentColor: '#FBBF24',
      badge: 'NUDGE 03 · DRAFT APPROVAL',
      title: `Send ${draft.channel} Check-In`,
      timeLabel: 'Today · 4:30 PM',
      scheduleLabel: 'Manual send only',
      detailBody: `Review your prepared ${draft.channel} note for ${draft.recipient}. Nothing goes out until you press send.`,
      recipient: draft.recipient,
      channel: draft.channel,
      draftText: draft.message,
    },
  ];
}

function splitWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

export default function AskAiSection() {
  const demoTriggerRef = useRef<HTMLSpanElement | null>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [selectedKey, setSelectedKey] = useState<AskQueryKey>('demo');
  const [targetPrompt, setTargetPrompt] = useState<string>(ASK_DATABASE.demo.prompt);
  const [inputValue, setInputValue] = useState<string>('');
  const [isTypingPrompt, setIsTypingPrompt] = useState<boolean>(true);
  const [autoSubmitAfterTyping, setAutoSubmitAfterTyping] = useState<boolean>(true);

  // 'idle' before Ask Doot is clicked -> 'dots' -> 'streaming' -> 'done'
  const [answerPhase, setAnswerPhase] = useState<'idle' | 'dots' | 'streaming' | 'done'>('idle');
  const [wordStep, setWordStep] = useState<number>(0);

  // Highlighted nudge index (cycles 0 -> 1 -> 2 after answer finishes)
  const [highlightedNudgeIdx, setHighlightedNudgeIdx] = useState<number>(0);

  // Smart Reminder & Draft Queue state
  const [activeReminderTitle, setActiveReminderTitle] = useState<string>(
    DRAFTS_BY_KEY.demo.reminderTitle
  );
  const [activeReminderDue, setActiveReminderDue] = useState<string>(
    DRAFTS_BY_KEY.demo.reminderDue
  );
  const [activeRecipient, setActiveRecipient] = useState<string>(DRAFTS_BY_KEY.demo.recipient);
  const [activeChannel, setActiveChannel] = useState<string>(DRAFTS_BY_KEY.demo.channel);
  const [draftMessage, setDraftMessage] = useState<string>(DRAFTS_BY_KEY.demo.message);
  const [sentStatus, setSentStatus] = useState<string | null>(null);

  const activeResult = ASK_DATABASE[selectedKey];
  const nudges = useMemo(() => buildNudgesForKey(selectedKey), [selectedKey]);

  useEffect(() => {
    const demoTrigger = demoTriggerRef.current;
    if (!demoTrigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(demoTrigger);
    return () => observer.disconnect();
  }, []);

  const answerWords = useMemo(
    () => [
      ...splitWords(activeResult.person),
      ...splitWords(activeResult.reason),
      ...splitWords(activeResult.action),
    ],
    [activeResult]
  );

  const personWordCount = splitWords(activeResult.person).length;
  const reasonWordCount = splitWords(activeResult.reason).length;

  const triggerAskForQuery = useCallback((queryText: string) => {
    const val = queryText.toLowerCase();
    let matchedKey: AskQueryKey = 'demo';

    if (val.includes('kite') || val.includes('priya')) {
      matchedKey = 'kitebridge';
    } else if (val.includes('design') || val.includes('maria') || val.includes('birth')) {
      matchedKey = 'designer';
    } else if (val.includes('quiet') || val.includes('reconnect') || val.includes('nina')) {
      matchedKey = 'reconnect';
    }

    const draft = DRAFTS_BY_KEY[matchedKey];
    const keyNudges = buildNudgesForKey(matchedKey);

    setSelectedKey(matchedKey);
    setHighlightedNudgeIdx(0);
    setActiveRecipient(draft.recipient);
    setActiveChannel(draft.channel);
    setActiveReminderTitle(keyNudges[0].title);
    setActiveReminderDue(keyNudges[0].timeLabel);
    setDraftMessage(draft.message);
    setSentStatus(null);

    // Show three dots first, then stream answer word by word
    setWordStep(0);
    setAnswerPhase('dots');
  }, []);

  // 1. Word-by-word automatic typing in the text box, then click "Ask Doot"
  useEffect(() => {
    if (!hasEnteredViewport || !isTypingPrompt) return;

    const words = splitWords(targetPrompt);
    if (words.length === 0) {
      setInputValue('');
      setIsTypingPrompt(false);
      return;
    }

    let idx = 0;
    setInputValue(words[0]);

    const typeInterval = setInterval(() => {
      idx += 1;
      if (idx < words.length) {
        setInputValue(words.slice(0, idx + 1).join(' '));
      } else {
        clearInterval(typeInterval);
        setIsTypingPrompt(false);

        if (autoSubmitAfterTyping) {
          setTimeout(() => {
            triggerAskForQuery(words.join(' '));
          }, 320);
        }
      }
    }, 150);

    return () => clearInterval(typeInterval);
  }, [hasEnteredViewport, targetPrompt, isTypingPrompt, autoSubmitAfterTyping, triggerAskForQuery]);

  // 2. Three dots -> word-by-word answer streaming after Ask Doot is clicked
  useEffect(() => {
    if (answerPhase === 'dots') {
      const dotTimer = setTimeout(() => {
        setWordStep(1);
        setAnswerPhase('streaming');
      }, 850);
      return () => clearTimeout(dotTimer);
    }

    if (answerPhase === 'streaming') {
      if (wordStep >= answerWords.length) {
        setAnswerPhase('done');
        return;
      }

      const streamTimer = setTimeout(() => {
        setWordStep((prev) => prev + 1);
      }, 65);

      return () => clearTimeout(streamTimer);
    }
  }, [answerPhase, wordStep, answerWords.length]);

  // 3. Cycle through the 3 nudges one by one once answer completes
  useEffect(() => {
    if (answerPhase !== 'done') return;

    const cycleTimer = setInterval(() => {
      setHighlightedNudgeIdx((prev) => {
        const next = (prev + 1) % nudges.length;
        const nextNudge = nudges[next];
        setActiveRecipient(nextNudge.recipient);
        setActiveChannel(nextNudge.channel);
        setActiveReminderTitle(nextNudge.title);
        setActiveReminderDue(nextNudge.timeLabel);
        setDraftMessage(nextNudge.draftText);
        return next;
      });
    }, 3400);

    return () => clearInterval(cycleTimer);
  }, [answerPhase, nudges]);

  const handleChipClick = (key: AskQueryKey) => {
    const nextPrompt = ASK_DATABASE[key].prompt;
    setSelectedKey(key);
    setTargetPrompt(nextPrompt);
    setInputValue('');
    setAnswerPhase('idle');
    setWordStep(0);
    setSentStatus(null);
    setAutoSubmitAfterTyping(true);
    setIsTypingPrompt(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsTypingPrompt(false);
    setAutoSubmitAfterTyping(false);
    setInputValue(e.target.value);
  };

  const handleAskSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsTypingPrompt(false);
    setAutoSubmitAfterTyping(false);
    if (!inputValue.trim()) return;
    triggerAskForQuery(inputValue);
  };

  const handleSelectNudge = (idx: number) => {
    const chosen = nudges[idx];
    setHighlightedNudgeIdx(idx);
    setActiveRecipient(chosen.recipient);
    setActiveChannel(chosen.channel);
    setActiveReminderTitle(chosen.title);
    setActiveReminderDue(chosen.timeLabel);
    setDraftMessage(chosen.draftText);
    setSentStatus(null);
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftMessage.trim()) return;
    setSentStatus(`Approved & sent to ${activeRecipient}`);
  };

  const visiblePerson =
    answerPhase === 'done'
      ? activeResult.person
      : splitWords(activeResult.person).slice(0, wordStep).join(' ');

  const reasonStart = personWordCount;
  const visibleReason =
    answerPhase === 'done'
      ? activeResult.reason
      : splitWords(activeResult.reason)
          .slice(0, Math.max(0, wordStep - reasonStart))
          .join(' ');

  const actionStart = personWordCount + reasonWordCount;
  const visibleAction =
    answerPhase === 'done'
      ? activeResult.action
      : splitWords(activeResult.action)
          .slice(0, Math.max(0, wordStep - actionStart))
          .join(' ');

  return (
    <section id="ask-ai" className="ask-ai-section">
      <div className="container">
        <Reveal className="section-header-center">
          <div className="eyebrow-pill pill-ink">✨ ASK AI &amp; FOLLOW-UPS</div>
          <h2 className="section-title-dark">
            Ask your network anything. Get the right nudge at the right time.
          </h2>
          <p className="section-desc-dark">
            Type or speak the way you naturally talk. Doot searches only your private contacts,
            notes, meetings, and promises — and never sends a message without you pressing send.
          </p>
        </Reveal>

        <style>{`
          @keyframes dotPulse {
            0%, 80%, 100% { transform: translateY(0); opacity: 0.35; }
            40% { transform: translateY(-5px); opacity: 1; }
          }
          .three-dots-loader {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 2px;
          }
          .three-dots-loader span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #FBBF24;
            animation: dotPulse 1.1s infinite ease-in-out;
          }
          .three-dots-loader span:nth-child(2) {
            animation-delay: 0.18s;
          }
          .three-dots-loader span:nth-child(3) {
            animation-delay: 0.36s;
          }
        `}</style>

        <div className="two-col ask-ai-layout" style={{ alignItems: 'start' }}>
          {/* LEFT COLUMN: Interactive Search Demo + Word-by-Word Answer (Only after Ask Doot) */}
          <Reveal className="ask-demo-box">
            <span
              ref={demoTriggerRef}
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#1D4ED8',
                textTransform: 'uppercase',
              }}
            >
              Try Interactive Search Demo
            </span>
            <h3
              style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#070B19',
                margin: '6px 0 14px',
              }}
            >
              “How Do I Help Today?”
            </h3>

            {/* Centered Autoplaying Video Right After Heading */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '22px 16px',
                marginBottom: '16px',
              }}
            >
              <video
                src="/assets/videos/video_1.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: '130px',
                  height: '140px',
                  borderRadius: '18px',
                  objectFit: 'cover',
                  display: 'block',
                  boxShadow: '0 8px 24px rgba(37, 99, 235, 0.35)',
                }}
              />
            </div>

            <div className="prompt-chips">
              {(Object.keys(ASK_DATABASE) as AskQueryKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`prompt-chip ${selectedKey === key ? 'active' : ''}`}
                  onClick={() => handleChipClick(key)}
                >
                  {ASK_DATABASE[key].prompt}
                </button>
              ))}
            </div>

            {/* Word-by-Word Typed Input Bar */}
            <form className="ask-input-row" onSubmit={handleAskSubmit}>
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type your question..."
                aria-label="Ask Doot about your contacts"
              />
              <button type="submit" className="btn btn-ink">
                Ask Doot
              </button>
            </form>

            {/* Answer only appears after Ask Doot is clicked */}
            {answerPhase !== 'idle' && (
              <div className="ask-answer-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '10px',
                  }}
                >
                  <strong style={{ fontSize: '1.08rem', color: '#FBBF24' }}>
                    {answerPhase === 'dots' ? '' : visiblePerson}
                  </strong>
                  <span
                    style={{
                      background: 'rgba(16,185,129,0.2)',
                      color: '#6EE7B7',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                    }}
                  >
                    Only Your Private Data
                  </span>
                </div>

                {answerPhase === 'dots' ? (
                  <div className="three-dots-loader" aria-label="Generating answer">
                    <span />
                    <span />
                    <span />
                  </div>
                ) : (
                  <>
                    <p style={{ color: '#E2E8F0', fontSize: '0.94rem', marginBottom: '10px' }}>
                      {visibleReason}
                    </p>
                    {visibleAction && (
                      <p style={{ color: '#93C5FD', fontSize: '0.86rem', fontWeight: 700 }}>
                        ⚡ Next Step: {visibleAction}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </Reveal>

          {/* RIGHT COLUMN ONLY: 3 Nudges Shown After Answer Completes
              - Non-highlighted nudges: dark schedule-style rows with left color accent & bell icon
              - Highlighted nudge: Smart Reminder & Draft Queue square-styled card */}
          {answerPhase === 'done' && (
            <Reveal>
              <div
                style={{
                  background: '#080C18',
                  color: '#F8FAFC',
                  borderRadius: '22px',
                  padding: '18px',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  boxShadow: 'var(--shadow-soft)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      letterSpacing: '0.07em',
                      color: '#FBBF24',
                      textTransform: 'uppercase',
                    }}
                  >
                    🔔 Nudges For This Question
                  </span>
                  <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>
                    {highlightedNudgeIdx + 1} of 3 active
                  </span>
                </div>

                {nudges.map((nudge, idx) => {
                  const isHighlighted = idx === highlightedNudgeIdx;

                  if (!isHighlighted) {
                    return (
                      <div
                        key={nudge.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleSelectNudge(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectNudge(idx);
                          }
                        }}
                        style={{
                          background: '#141926',
                          borderRadius: '14px',
                          padding: '12px 14px',
                          borderLeft: `4px solid ${nudge.accentColor}`,
                          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                          borderRight: '1px solid rgba(255, 255, 255, 0.06)',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: '0.9rem',
                              fontWeight: 800,
                              color: '#FFFFFF',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {nudge.title}
                          </div>
                          <div
                            style={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: '#E2E8F0',
                              marginTop: '2px',
                            }}
                          >
                            {nudge.timeLabel}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginTop: '1px' }}>
                            {nudge.scheduleLabel}
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          style={{
                            fontSize: '0.95rem',
                            color: '#94A3B8',
                            flexShrink: 0,
                          }}
                        >
                          🔔
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={nudge.id}
                      style={{
                        width: '100%',
                        maxWidth: '340px',
                        aspectRatio: '1 / 1',
                        alignSelf: 'center',
                        background: '#0B1021',
                        color: '#F8FAFC',
                        borderRadius: '18px',
                        padding: '16px',
                        border: `1.5px solid ${nudge.accentColor}`,
                        boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxSizing: 'border-box',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '8px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 800,
                              letterSpacing: '0.06em',
                              color: '#FBBF24',
                              textTransform: 'uppercase',
                            }}
                          >
                            ⏰ Smart Reminder &amp; Draft Queue
                          </span>
                          <span
                            style={{
                              background: 'rgba(251, 191, 36, 0.14)',
                              border: '1px solid rgba(251, 191, 36, 0.35)',
                              color: '#FDE68A',
                              padding: '2px 8px',
                              borderRadius: '999px',
                              fontSize: '0.68rem',
                              fontWeight: 700,
                            }}
                          >
                            {activeReminderDue}
                          </span>
                        </div>

                        <div
                          style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '10px',
                            padding: '8px 10px',
                            marginBottom: '10px',
                          }}
                        >
                          <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>
                            {nudge.badge}
                          </div>
                          <div
                            style={{
                              fontSize: '0.84rem',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              marginTop: '2px',
                            }}
                          >
                            {activeReminderTitle}
                          </div>
                        </div>
                      </div>

                      <form onSubmit={handleSendDraft}>
                        <label
                          htmlFor="doot-draft-message"
                          style={{
                            display: 'block',
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            color: '#CBD5E1',
                            marginBottom: '4px',
                          }}
                        >
                          Draft to {activeRecipient} · {activeChannel}
                        </label>
                        <textarea
                          id="doot-draft-message"
                          rows={2}
                          value={draftMessage}
                          onChange={(e) => {
                            setDraftMessage(e.target.value);
                            setSentStatus(null);
                          }}
                          style={{
                            width: '100%',
                            borderRadius: '10px',
                            padding: '7px 9px',
                            background: '#131C36',
                            color: '#F8FAFC',
                            border: '1px solid rgba(148, 163, 184, 0.28)',
                            fontSize: '0.76rem',
                            lineHeight: 1.35,
                            resize: 'none',
                            boxSizing: 'border-box',
                          }}
                        />

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            marginTop: '8px',
                          }}
                        >
                          <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>
                            {sentStatus ? (
                              <strong style={{ color: '#34D399' }}>✓ {sentStatus}</strong>
                            ) : (
                              'Drafts only'
                            )}
                          </span>
                          <button
                            type="submit"
                            className="btn btn-ink"
                            style={{
                              background: '#10B981',
                              color: '#042F2E',
                              fontWeight: 800,
                              padding: '5px 10px',
                              fontSize: '0.74rem',
                            }}
                          >
                            Send ✓
                          </button>
                        </div>
                      </form>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}