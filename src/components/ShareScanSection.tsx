'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { SHARE_MODES, ShareModeKey } from '@/data/dootData';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface ShareStepDetail {
  text: string;
  imageSrc: string;
  imageAlt: string;
}

interface ShareCardItem {
  key: ShareModeKey;
  stepBadge: string;
  title: string;
  subtitle: string;
  cardImageSrc: string;
  cardImageAlt: string;
  colorClass: string;
  icon: string;
  explanation: string;
  howItWorks: ShareStepDetail[];
}

const SHARE_CARDS: ShareCardItem[] = [
  {
    key: 'qr' as ShareModeKey,
    stepBadge: '01 / 05',
    title: 'QR Code',
    subtitle: 'Instant Camera Scan · No App Needed',
    cardImageSrc: '/assets/images/qr-scan.jpg',
    cardImageAlt: 'Sharing Doot card via QR code scan with no app needed',
    colorClass: 'share-solid--blue',
    icon: '/assets/images/qr-icon.jpg',
    explanation:
      'Show your dynamic QR code in person. Anyone can point their camera at your screen and save your card right in their browser without installing Doot.',
    howItWorks: [
      {
        text: 'Pull up your Doot QR code at a meeting, cafe, or expo booth.',
        imageSrc: '/assets/images/qr-scan.jpg',
        imageAlt: 'Step 1: Open Doot QR code on screen',
      },
      {
        text: 'They scan the code with their phone camera.',
        imageSrc: '/assets/images/share-qr.jpg',
        imageAlt: 'Step 2: Other person scans QR code with camera',
      },
      {
        text: 'Your card opens instantly with one-tap contact saving.',
        imageSrc: '/assets/images/share-qr-step-3.jpg',
        imageAlt: 'Step 3: Contact card saved in one tap',
      },
    ],
  },
  {
    key: 'whatsapp' as ShareModeKey,
    stepBadge: '02 / 05',
    title: 'WhatsApp / Link',
    subtitle: 'Chat Share · Direct Card Link',
    cardImageSrc: '/assets/images/whatsapp-share.jpg',
    cardImageAlt: 'Sharing Doot digital card link over WhatsApp or messaging app',
    colorClass: 'share-solid--green',
    icon: '/assets/images/whatsapp-icon.png',
    explanation:
      'Send your card link over WhatsApp or any chat app so your details stay pinned right inside the conversation thread after you finish talking.',
    howItWorks: [
      {
        text: 'Select WhatsApp or copy your personal Doot card link.',
        imageSrc: '/assets/images/whatsapp-share.jpg',
        imageAlt: 'Step 1: Choose WhatsApp or copy card link',
      },
      {
        text: 'Send the link in chat right after your conversation.',
        imageSrc: '/assets/images/whatsapp-share-step-2.jpg',
        imageAlt: 'Step 2: Send Doot link inside chat thread',
      },
      {
        text: 'They tap the link to view your live card and save your info.',
        imageSrc: '/assets/images/whatsapp-share-step-3.jpg',
        imageAlt: 'Step 3: Recipient opens live card and saves details',
      },
    ],
  },
  {
    key: 'nfc' as ShareModeKey,
    stepBadge: '03 / 05',
    title: 'NFC Tap',
    subtitle: 'Tap & Go · Card, Sticker or Badge',
    cardImageSrc: '/assets/images/share-nfc.jpg',
    cardImageAlt: 'Tapping an NFC card or sticker to share Doot contact details',
    colorClass: 'share-solid--purple',
    icon: '/assets/images/nfc-icon.png',
    explanation:
      'Tap an NFC card, sticker, or badge against a compatible phone for a fast, frictionless exchange during busy events and booth visits.',
    howItWorks: [
      {
        text: 'Hold your NFC card, sticker, or badge near their phone.',
        imageSrc: '/assets/images/share-nfc.jpg',
        imageAlt: 'Step 1: Bring NFC card or sticker near phone',
      },
      {
        text: 'A tap prompt appears automatically on compatible devices.',
        imageSrc: '/assets/images/share-nfc-step-2.jpg',
        imageAlt: 'Step 2: Tap notification prompt pops up',
      },
      {
        text: 'Your profile loads in seconds with zero typing.',
        imageSrc: '/assets/images/share-nfc-step-3.jpg',
        imageAlt: 'Step 3: Digital card opens immediately',
      },
    ],
  },
  {
    key: 'wallet' as ShareModeKey,
    stepBadge: '04 / 05',
    title: 'Phone Wallet',
    subtitle: 'Apple & Google Wallet · Fast Access',
    cardImageSrc: '/assets/images/phone-wallet.jpg',
    cardImageAlt: 'Accessing Doot card pass from Phone Wallet',
    colorClass: 'share-solid--amber',
    icon: '/assets/images/google-wallet.jpg',
    explanation:
      'Keep your Doot card inside Apple Wallet or Google Wallet so you can open it in a second—even when cellular signal is weak or unavailable.',
    howItWorks: [
      {
        text: 'Add your Doot pass to Apple Wallet or Google Wallet.',
        imageSrc: '/assets/images/phone-wallet.jpg',
        imageAlt: 'Step 1: Add Doot pass to Phone Wallet',
      },
      {
        text: 'Open Wallet anytime from your phone or lock screen.',
        imageSrc: '/assets/images/wallet-step-2.jpg',
        imageAlt: 'Step 2: Open pass quickly from Wallet',
      },
      {
        text: 'Let them scan or view your essential card details immediately.',
        imageSrc: '/assets/images/wallet-step-3.jpg',
        imageAlt: 'Step 3: Share card details on the spot',
      },
    ],
  },
  {
    key: 'widget' as ShareModeKey,
    stepBadge: '05 / 05',
    title: 'Home Widget',
    subtitle: 'Home Screen Shortcut · One Tap Away',
    cardImageSrc: '/assets/images/widgets.jpg',
    cardImageAlt: 'Sharing Doot card directly from a Home Screen widget',
    colorClass: 'share-solid--pink',
    icon: '/assets/images/widget.jpg',
    explanation:
      'Pin the Doot widget to your home screen so sharing is always one tap away—no searching through folders or menus while someone waits.',
    howItWorks: [
      {
        text: 'Add the Doot Share Widget to your phone home screen.',
        imageSrc: '/assets/images/widgets.jpg',
        imageAlt: 'Step 1: Pin Doot widget on home screen',
      },
      {
        text: 'Tap the widget whenever someone asks for your card.',
        imageSrc: '/assets/images/widgets-step-2.jpg',
        imageAlt: 'Step 2: Tap widget directly on home screen',
      },
      {
        text: 'Share your QR or link right away in a single tap.',
        imageSrc: '/assets/images/widgets-step-3.jpg',
        imageAlt: 'Step 3: Instant share view opens in one tap',
      },
    ],
  },
];


export default function ShareScanSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);
  const [isAutoSwipe, setIsAutoSwipe] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isScrollStoryActive, setIsScrollStoryActive] = useState<boolean>(false);
  const scrollStoryRef = useRef<HTMLDivElement | null>(null);
  const deckStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let progressFrame = 0;
    let animationFrame = 0;
    let lastScrollIndex: number | null = null;
    let targetProgress = 0;
    let displayedProgress = 0;

    const animateStackProgress = () => {
      const deckStage = deckStageRef.current;
      if (!deckStage) {
        animationFrame = 0;
        return;
      }

      displayedProgress += (targetProgress - displayedProgress) * 0.28;
      if (Math.abs(targetProgress - displayedProgress) < 0.001) {
        displayedProgress = targetProgress;
      }

      deckStage.style.setProperty('--scroll-stack-opacity', `${displayedProgress}`);
      deckStage.style.setProperty(
        '--scroll-stack-transform',
        `translate3d(${22 * displayedProgress}px, ${-18 * displayedProgress}px, 0) rotate(${4.4 * displayedProgress}deg)`
      );

      if (displayedProgress !== targetProgress) {
        animationFrame = requestAnimationFrame(animateStackProgress);
      } else {
        animationFrame = 0;
      }
    };

    const updateScrollProgress = () => {
      if (progressFrame) return;
      progressFrame = requestAnimationFrame(() => {
        progressFrame = 0;
        const scrollStory = scrollStoryRef.current;
        if (!scrollStory) return;

        const storyRect = scrollStory.getBoundingClientRect();
        const scrollDistance = Math.max(scrollStory.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(1, Math.max(0, -storyRect.top / scrollDistance));
        targetProgress = progress;
        const nextIndex = Math.min(
          SHARE_CARDS.length - 1,
          Math.floor(progress * SHARE_CARDS.length)
        );
        const storyIsActive = storyRect.top <= 0 && storyRect.bottom >= window.innerHeight;

        setIsScrollStoryActive(storyIsActive);
        if (nextIndex !== lastScrollIndex) {
          lastScrollIndex = nextIndex;
          setActiveIndex(nextIndex);
          setActiveStep(0);
          setIsSwiping(false);
        }

        if (!animationFrame) animateStackProgress();
      });
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress);

    return () => {
      cancelAnimationFrame(progressFrame);
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, [SHARE_CARDS.length]);

  const cards = SHARE_CARDS.map((card) => {
    const matched = SHARE_MODES.find((m) => m.key === card.key);
    return {
      ...card,
      tabLabel: matched?.label ?? card.title,
      explanation: matched?.description ?? card.explanation,
    };
  });

  const currentCard = cards[activeIndex] ?? cards[0];

  const triggerSwipeTo = (targetIndex: number) => {
    if (targetIndex === activeIndex || isSwiping) return;
    setIsSwiping(true);
    window.setTimeout(() => {
      setActiveIndex(targetIndex);
      setActiveStep(0);
      setIsSwiping(false);
    }, 320);
  };

  // Complete each step before advancing to the next card.
  useEffect(() => {
    if (!isAutoSwipe || isHovered || isSwiping) return;

    const stepTimer = window.setTimeout(() => {
      const lastStepIndex = currentCard.howItWorks.length - 1;

      if (activeStep < lastStepIndex) {
        setActiveStep(activeStep + 1);
        return;
      }

      if (isScrollStoryActive) {
        setActiveStep(0);
        return;
      }

      const nextIndex = (activeIndex + 1) % cards.length;
      setIsSwiping(true);
      window.setTimeout(() => {
        setActiveIndex(nextIndex);
        setActiveStep(0);
        setIsSwiping(false);
      }, 320);
    }, 1500);

    return () => window.clearTimeout(stepTimer);
  }, [activeIndex, activeStep, currentCard.howItWorks.length, isAutoSwipe, isHovered, isSwiping, isScrollStoryActive, cards.length]);

  const handleTabClick = (idx: number) => {
    setIsAutoSwipe(false);
    triggerSwipeTo(idx);
  };

  const handleNext = () => {
    setIsAutoSwipe(false);
    triggerSwipeTo((activeIndex + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsAutoSwipe(false);
    triggerSwipeTo((activeIndex - 1 + cards.length) % cards.length);
  };

  const activeStepObj =
    currentCard.howItWorks[activeStep] ?? currentCard.howItWorks[0];

  return (
    <section id="share-scan" className="capture-section">
      <div className="container">
        <Reveal className="section-header-center">
          <div className="eyebrow-pill pill-emerald">⚡ EFFORTLESS EXCHANGE</div>
          <h2 className="section-title-dark">
            One card. Five ways to share. Zero typing to save.
          </h2>
          <p className="section-desc-dark">
            Across a cafe table or in a basement expo hall with zero signal, share
            your card without requiring the other person to install an app — and
            scan paper cards in seconds.
          </p>
        </Reveal>

        {/* LEFT 3/4 SWIPE CARD DECK + RIGHT 1/4 TABS & 4 MINI CARDS */}
        <div className="share-scroll-story" ref={scrollStoryRef}>
          <div
            className="share-split-layout"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
          {/* LEFT 3/4: EXPANDED STACKED SWIPE DECK + LARGE SOLID CARD */}
          <div className="share-deck-stage" ref={deckStageRef}>
            {cards
              .slice(0, activeIndex)
              .reverse()
              .map((card, stackIndex) => (
                <div
                  key={card.key}
                  className={`share-stack-layer ${card.colorClass}`}
                  data-stack-depth={stackIndex}
                  aria-hidden="true"
                >
                  <img src={card.cardImageSrc} alt="" />
                  <span>{card.title}</span>
                </div>
              ))}

            <article
              key={currentCard.key}
              className={`share-large-card ${currentCard.colorClass} ${
                isSwiping ? 'is-swiping-out' : 'is-swiping-in'
              }`}
            >
              <div className="share-large-top-grid">
                {/* Main Share Mode Image */}
                <div className="share-large-media-col">
                  <div className="share-large-image-frame">
                    <span className="share-large-badge">
                      <Sparkles size={13} />
                      {currentCard.stepBadge} · {currentCard.title.toUpperCase()}
                    </span>
                    <img
                      src={currentCard.cardImageSrc}
                      alt={currentCard.cardImageAlt}
                      className="share-large-img"
                    />
                  </div>
                </div>

                {/* Title + Explanation + Active Step Preview Image */}
                <div className="share-large-info-col">
                  <div className="share-large-title-row">
                    <div className="share-large-icon-box">
                      <img src={currentCard.icon} alt={`${currentCard.title} icon`} />
                    </div>
                    <div>
                      <span className="share-large-sub">
                        {currentCard.subtitle}
                      </span>
                      <h3 className="share-large-title">{currentCard.title}</h3>
                    </div>
                  </div>

                  <p className="share-large-desc">{currentCard.explanation}</p>

                  {/* Active Step Visual */}
                  <div className="share-active-step-visual">
                    <img
                      src={activeStepObj.imageSrc}
                      alt={activeStepObj.imageAlt}
                      className="share-step-preview-img"
                    />
                    <div className="share-step-preview-caption">
                      <span>STEP 0{activeStep + 1} PREVIEW</span>
                      <p>{activeStepObj.text}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inner "How It Works" Panel with Custom Background + Per-Step Images */}
              <div className="share-how-panel">
                <div className="share-how-panel-title">
                  How It Works · Step-by-Step
                </div>

                <div className="share-how-cards-row">
                  {currentCard.howItWorks.map((stepItem, idx) => {
                    const isCurrent = activeStep === idx;
                    const isDone = idx < activeStep;

                    return (
                      <button
                        key={`${currentCard.key}-step-${idx}`}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className={`share-how-step-card ${
                          isCurrent ? 'is-step-current' : ''
                        } ${isDone ? 'is-step-completed' : ''}`}
                      >
                        <div className="share-how-step-thumb">
                          <img
                            src={stepItem.imageSrc}
                            alt={stepItem.imageAlt}
                          />
                        </div>

                        <div className="share-how-step-body">
                          <div className="share-how-step-top">
                            <span className="share-how-step-badge">
                              {isDone ? (
                                <CheckCircle2 size={15} strokeWidth={2.5} />
                              ) : (
                                `0${idx + 1}`
                              )}
                            </span>
                            <span className="share-how-step-tag">
                              Step 0{idx + 1}
                            </span>
                          </div>
                          <p className="share-how-step-copy">{stepItem.text}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </div>

          {/* RIGHT 1/4: ALL 5 TABS + 4 COMPACT HIGHLIGHT CARDS */}
          <aside className="share-right-column" aria-label="Share modes and highlights">
            <div className="share-tabs-sidebar">
              <div className="share-sidebar-header">
                <span className="share-sidebar-label">5 SHARE MODES</span>
                <button
                  type="button"
                  onClick={() => setIsAutoSwipe((prev) => !prev)}
                  className="share-swipe-toggle"
                  aria-pressed={isAutoSwipe}
                >
                  {isAutoSwipe ? (
                    <>
                      <Pause size={13} /> Auto On
                    </>
                  ) : (
                    <>
                      <Play size={13} /> Auto Off
                    </>
                  )}
                </button>
              </div>

              <div className="share-vertical-tablist" role="tablist">
                {cards.map((card, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={card.key}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleTabClick(idx)}
                      className={`share-side-tab ${
                        isSelected ? 'is-side-active' : ''
                      }`}
                    >
                      <span className="share-side-icon">
                        <img src={card.icon} alt="" aria-hidden="true" />
                      </span>
                      <span className="share-side-text">
                        <strong>{card.tabLabel}</strong>
                        <small>Mode {card.stepBadge}</small>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="share-deck-arrows">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="share-deck-btn"
                  aria-label="Previous card"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="share-deck-btn"
                  aria-label="Next card"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* 4 COMPACT HIGHLIGHT CARDS IN RIGHT COLUMN */}
            <div className="share-large-offline-strip">
                    <div>
                      <strong>Offline Card Mode Ready</strong>
                      <span>
                        Works without internet — shares essential details anywhere.
                      </span>
                    </div>
                    <span className="share-large-offline-tag">
                      ONLINE / OFFLINE
                    </span>
                  </div>
          </aside>
          </div>
        </div>
      </div>
    </section>
  );
}