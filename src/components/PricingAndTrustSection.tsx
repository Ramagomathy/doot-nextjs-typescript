import React from 'react';
import Reveal from './Reveal';
import { PRICING_PLANS } from '@/data/dootData';

export default function PricingAndTrustSection() {
  return (
    <>
      <section className="trust-strip">
        <div className="container trust-items">
          <span>📶 Offline First — Works without signal</span>
          <span>🔒 Only Your Data — Private to your contacts</span>
          <span>🛡️ Two-Step Sign-in &amp; Verified Mobile</span>
          <span>🗑️ Delete Means Permanent Delete</span>
        </div>
      </section>

      <section id="pricing" className="pricing-section">
        <div className="container">
          <Reveal className="section-header-center">
            <div className="eyebrow-pill pill-ink">💎 SIMPLE, TRANSPARENT PLANS</div>
            <h2 className="section-title-dark">Start free. Grow when ready.</h2>
            <p className="section-desc-dark">
              Paid plans include a 1-week free trial. Switch or cancel anytime.
            </p>
          </Reveal>

          <Reveal className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card ${plan.recommended ? 'recommended' : ''}`}
              >
                {plan.recommended && <div className="ribbon">Recommended</div>}
                <div>
                  <span className={`eyebrow-pill ${plan.badgeClass}`}>{plan.badge}</span>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800 }}>{plan.name}</h3>
                  <div className="plan-price" style={plan.priceColor ? { color: plan.priceColor } : undefined}>
                    {plan.price}{' '}
                    <span style={{ fontSize: '0.95rem', fontWeight: 600, color: plan.subColor }}>
                      / month
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: plan.recommended ? '#CBD5E1' : '#64748B' }}>
                    {plan.description}
                  </p>
                  <ul className="plan-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>✓ {feat}</li>
                    ))}
                  </ul>
                </div>
                <a href="#" className={`btn ${plan.ctaClass}`} style={{ width: '100%' }}>
                  {plan.ctaText}
                </a>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
