import React from 'react';

export default function Header() {
    return (
        <header className="header">
            <div className="header-logo">
                <div className="logo-icon">🏍️</div>
                <div>
                    <div className="logo-text">THROTTLE</div>
                    <div className="logo-sub">EST. 2024</div>
                </div>
            </div>
            <nav className="header-nav">
                <a href="#routes" className="nav-link">Routes</a>
                <a href="#about" className="nav-link">About</a>
                <a href="#journal" className="nav-link">Journal</a>
            </nav>
            <button className="header-cta">PLAN RIDE</button>
        </header>
    );
}
