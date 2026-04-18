import React from 'react';
import { Search } from 'lucide-react';
import { DIFFICULTIES, REGIONS, TAGS } from '../data/routes';

export default function FilterBar({
    searchQuery, setSearchQuery,
    selectedDifficulty, setSelectedDifficulty,
    selectedRegion, setSelectedRegion,
    selectedTag, setSelectedTag,
    resultCount
}) {
    return (
        <div className="filter-bar">
            <div className="search-box">
                <Search size={18} />
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search routes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="filter-group">
                <span className="filter-label">Difficulty</span>
                {DIFFICULTIES.slice(0, 5).map(diff => (
                    <button
                        key={diff}
                        className={`filter-chip ${selectedDifficulty === diff ? 'active' : ''}`}
                        onClick={() => setSelectedDifficulty(diff)}
                    >
                        {diff}
                    </button>
                ))}
            </div>

            <div className="filter-group">
                <select
                    className="filter-select"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                >
                    <option value="All">All Regions</option>
                    {REGIONS.filter(r => r !== 'All').map(region => (
                        <option key={region} value={region}>{region}</option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <select
                    className="filter-select"
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                >
                    <option value="All">All Tags</option>
                    {TAGS.filter(t => t !== 'All').map(tag => (
                        <option key={tag} value={tag}>{tag}</option>
                    ))}
                </select>
            </div>

            <div className="results-count">{resultCount} ROUTES FOUND</div>
        </div>
    );
}
