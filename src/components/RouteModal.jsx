import React, { useEffect } from 'react';
import { X, MapPin, Route as RouteIcon, Info, PenTool, ExternalLink } from 'lucide-react';

export default function RouteModal({ route, onClose }) {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'auto'; };
    }, []);

    if (!route) return null;

    const handleOverlayClick = (e) => {
        if (e.target.className === 'modal-overlay') {
            onClose();
        }
    };

    const mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${route.waypoints[0].lat},${route.waypoints[0].lng}&destination=${route.waypoints[route.waypoints.length - 1].lat},${route.waypoints[route.waypoints.length - 1].lng}&waypoints=${route.waypoints.slice(1, -1).map(w => `${w.lat},${w.lng}`).join('|')}`;

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><X size={20} /></button>

                <div className="modal-hero">
                    <span className="modal-emoji">{route.image}</span>
                    <div className="modal-meta">
                        <span className={`difficulty-badge diff-${route.difficulty}`}>
                            {route.difficulty}
                        </span>
                        <div className="card-region" style={{ color: 'var(--text-secondary)' }}>
                            <MapPin size={14} /> {route.region}
                        </div>
                    </div>
                    <h2 className="modal-name">{route.name}</h2>
                    <p className="modal-tagline">{route.tagline}</p>
                    <p className="modal-description">{route.description}</p>

                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="header-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '24px', textDecoration: 'none' }}>
                        OPEN IN GOOGLE MAPS <ExternalLink size={16} />
                    </a>
                </div>

                <div className="modal-body">
                    <div>
                        <div className="modal-section-title">THE NUMBERS</div>
                        <div className="stats-grid">
                            <div className="modal-stat-card">
                                <div className="modal-stat-label">DISTANCE</div>
                                <div className="modal-stat-value">{route.distance} km</div>
                            </div>
                            <div className="modal-stat-card">
                                <div className="modal-stat-label">DURATION</div>
                                <div className="modal-stat-value">{route.duration}</div>
                            </div>
                            <div className="modal-stat-card">
                                <div className="modal-stat-label">ELEVATION</div>
                                <div className="modal-stat-value">{route.elevation.min}m to {route.elevation.max}m</div>
                            </div>
                            <div className="modal-stat-card">
                                <div className="modal-stat-label">BEST SEASON</div>
                                <div className="modal-stat-value" style={{ fontSize: '14px' }}>{route.season}</div>
                            </div>
                        </div>

                        <div className="modal-section-title" style={{ marginTop: '32px' }}>HIGHLIGHTS</div>
                        <div className="highlights-list">
                            {route.highlights.map((highlight, idx) => (
                                <div key={idx} className="highlight-item">
                                    <div className="highlight-dot" style={{ backgroundColor: route.color }}></div>
                                    {highlight}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="modal-section-title">PRACTICAL INFO</div>
                        <div className="info-cards">
                            <div className="info-card">
                                <RouteIcon className="info-card-icon" color={route.color} />
                                <div>
                                    <div className="info-card-label">ROAD TYPE</div>
                                    <div className="info-card-value">{route.roadType}</div>
                                </div>
                            </div>
                            <div className="info-card">
                                <PenTool className="info-card-icon" color={route.color} />
                                <div>
                                    <div className="info-card-label">FUEL AVAILABILITY</div>
                                    <div className="info-card-value">{route.fuel}</div>
                                </div>
                            </div>
                            <div className="info-card">
                                <Info className="info-card-icon" color={route.color} />
                                <div>
                                    <div className="info-card-label">PERMITS</div>
                                    <div className="info-card-value">{route.permit}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="waypoints-section">
                        <div className="modal-section-title">ROUTE LOG</div>
                        <div className="waypoints-track">
                            {route.waypoints.map((waypoint, index) => (
                                <React.Fragment key={index}>
                                    <div className="waypoint">
                                        <div className="waypoint-dot-outer" style={{ borderColor: route.color }}></div>
                                        <div className="waypoint-name">{waypoint.name}</div>
                                    </div>
                                    {index < route.waypoints.length - 1 && (
                                        <div style={{ flex: 1, minWidth: '20px', height: '1px', background: 'var(--border)', margin: '0 8px' }}></div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
