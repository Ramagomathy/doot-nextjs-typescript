import React from 'react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div style={{ maxWidth: '360px' }}>
            <div className="brand" style={{ marginBottom: '14px' }}>
              <div className="brand-icon">
                <Image
                  src="/assets/images/doot-icon.png"
                  alt="Doot Logo"
                  width={32}
                  height={32}
                />
              </div>
              <div className="brand-text">
                <strong>Doot</strong>
                <span>Digital business cards, remembered</span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem' }}>
              Meet once. Stay remembered. Your digital business card, AI notetaker, and private relationship memory in one app.
            </p>
          </div>

          <div>
            <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '10px' }}>Product</strong>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '8px', fontSize: '0.88rem' }}>
              <li><a href="#why-doot" style={{ color: '#94A3B8', textDecoration: 'none' }}>Why Doot</a></li>
              <li><a href="#share-scan" style={{ color: '#94A3B8', textDecoration: 'none' }}>QR, NFC &amp; Card Scanner</a></li>
              <li><a href="#ai-notetaker" style={{ color: '#94A3B8', textDecoration: 'none' }}>AI Notetaker</a></li>
              <li><a href="#ask-ai" style={{ color: '#94A3B8', textDecoration: 'none' }}>Ask AI</a></li>
            </ul>
          </div>

          <div>
            <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '10px' }}>Integrations</strong>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '8px', fontSize: '0.88rem' }}>
              <li>HubSpot &amp; Pipedrive</li>
              <li>Zoho &amp; GoHighLevel</li>
              <li>Zapier &amp; CSV Export</li>
              <li>ChatGPT &amp; Claude (MCP)</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Doot. Built from the Doot Product Catalogue Analysis.</span>
          <span>Works offline · Private by design</span>
        </div>
      </div>
    </footer>
  );
}
