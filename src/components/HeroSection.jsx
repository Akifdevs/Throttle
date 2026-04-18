import React from 'react';

export default function HeroSection() {
    return (
        <section className="hero">
            <div className="hero-bg-text">RIDE</div>
            <div className="hero-eyebrow">
                <div className="hero-dot"></div>
                <span>ALL NEW CURATED ROUTES</span>
            </div>
            <h1 className="hero-title">DISCOVER THE <span className="accent">WILD</span></h1>
            <p className="hero-subtitle">
                A beautifully designed guide for discovering and planning motorcycling routes across India.
                From the high-altitude deserts of Ladakh to the coastal switchbacks of the South.
            </p>
            <div className="hero-stats">
                <div className="stat">
                    <span className="stat-number">8</span>
                    <span className="stat-label">Epic Routes</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat">
                    <span className="stat-number">4,400+</span>
                    <span className="stat-label">Kilometres</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat">
                    <span className="stat-number">5,328m</span>
                    <span className="stat-label">Highest Point</span>
                </div>
            </div>
        </section>
    );
}
