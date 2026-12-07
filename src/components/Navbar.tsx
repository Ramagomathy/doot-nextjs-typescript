import React from 'react';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#" className="brand">
          <div className="brand-icon">
            <Image
              src="/assets/images/doot-icon.png"
              alt="Doot Logo"
              width={32}
              height={32}
              unoptimized
            />
          </div>
          <div className="brand-text">
            <strong>Doot</strong>
            <span>Digital business cards, remembered</span>
          </div>
        </a>
        <ul className="nav-links">
          <li><a href="#why-doot">Why Doot</a></li>
          <li><a href="#share-scan">Share &amp; Scan</a></li>
          <li><a href="#ai-notetaker">AI Notetaker</a></li>
          <li><a href="#ask-ai">Ask AI</a></li>
          <li><a href="#all-features">All Features</a></li>
          <li><a href="#pricing">Plans</a></li>
        </ul>
        <div className="nav-actions">
          <a href="#day-timeline" className="btn btn-outline-light">Take the Full Tour</a>
          <a href="#pricing" className="btn btn-amber">Start Free →</a>
        </div>
      </div>
    </header>
  );
}
