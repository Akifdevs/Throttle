import React, { useState, useMemo } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FilterBar from './components/FilterBar';
import RouteGrid from './components/RouteGrid';
import RouteModal from './components/RouteModal';
import { ROUTES } from './data/routes';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const filteredRoutes = useMemo(() => {
    return ROUTES.filter(route => {
      const matchSearch = route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        route.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDifficulty = selectedDifficulty === 'All' || route.difficulty === selectedDifficulty;
      const matchRegion = selectedRegion === 'All' || route.region === selectedRegion;
      const matchTag = selectedTag === 'All' || route.tags.includes(selectedTag);
      return matchSearch && matchDifficulty && matchRegion && matchTag;
    });
  }, [searchQuery, selectedDifficulty, selectedRegion, selectedTag]);

  return (
    <div className="app">
      <Header />
      <HeroSection />
      <FilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedDifficulty={selectedDifficulty}
        setSelectedDifficulty={setSelectedDifficulty}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        selectedTag={selectedTag}
        setSelectedTag={setSelectedTag}
        resultCount={filteredRoutes.length}
      />
      <RouteGrid routes={filteredRoutes} onRouteClick={setSelectedRoute} />
      {selectedRoute && (
        <RouteModal route={selectedRoute} onClose={() => setSelectedRoute(null)} />
      )}
    </div>
  );
}

export default App;
