import React from 'react';
import RouteCard from './RouteCard';

export default function RouteGrid({ routes, onRouteClick }) {
    return (
        <div className="route-grid">
            {routes.length > 0 ? (
                routes.map(route => (
                    <RouteCard key={route.id} route={route} onClick={onRouteClick} />
                ))
            ) : (
                <div className="no-results">
                    <div className="no-results-icon">🏍️💨</div>
                    <h3>No routes found</h3>
                    <p>Try adjusting your search or filters to find what you're looking for.</p>
                </div>
            )}
        </div>
    );
}
