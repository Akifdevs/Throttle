import React from 'react';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';

export default function RouteCard({ route, onClick }) {
    return (
        <div className="route-card" onClick={() => onClick(route)}>
            <div className="card-header">
                <div>
                    <span className="card-emoji">{route.image}</span>
                    <div className="card-accent-line" style={{ backgroundColor: route.color }}></div>
                    <h3 className="card-name">{route.name}</h3>
                    <p className="card-tagline">{route.tagline}</p>
                    <div className="card-region">
                        <MapPin size={12} />
                        {route.region}
                    </div>
                </div>
                <span className={`difficulty-badge diff-${route.difficulty}`}>
                    {route.difficulty}
                </span>
            </div>
            <div className="card-body">
                <p className="card-description">{route.description}</p>
                <div className="card-stats">
                    <div className="card-stat">
                        <span className="card-stat-label">DIST</span>
                        <span className="card-stat-value">{route.distance} km</span>
                    </div>
                    <div className="card-stat">
                        <span className="card-stat-label">TIME</span>
                        <span className="card-stat-value">{route.duration}</span>
                    </div>
                    <div className="card-stat">
                        <span className="card-stat-label">ALT</span>
                        <span className="card-stat-value">{route.elevation.max}m</span>
                    </div>
                </div>
                <div className="card-tags">
                    {route.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="card-tag">{tag}</span>
                    ))}
                </div>
            </div>
            <div className="card-footer">
                <div className="card-season">
                    <Calendar size={14} />
                    {route.season}
                </div>
                <div className="view-btn">
                    VIEW <ArrowRight size={16} />
                </div>
            </div>
        </div>
    );
}
