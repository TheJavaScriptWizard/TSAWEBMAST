import { useState, useEffect } from 'react';
import Spotlight from '../components/Spotlight';
import Directory from '../components/Directory';
import Map from '../components/Map';
import CommunityEvents from '../components/CommunityEvents';
import VolunteerMatcher from '../components/VolunteerMatcher';
import type { Resource } from '../types';

const Home = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      setIsLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (search) queryParams.append('search', search);
        if (category) queryParams.append('category', category);

        const apiUrl = import.meta.env.VITE_API_URL || '/api';
        const res = await fetch(`${apiUrl}/resources?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setResources(data || []);
        }
      } catch (err) {
        console.error("Failed to fetch resources", err);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchResources, 300);
    return () => clearTimeout(debounceTimer);
  }, [search, category]);

  return (
    <div className="animate-fade-in-up space-y-20 p-2">
      <header className="text-center pt-8 pb-12">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-ocean-500/30 bg-ocean-500/10 text-ocean-500 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
          Welcome to
        </div>
        <h1 className="heading-display text-5xl md:text-7xl mb-6">Satellite Beach</h1>
        <p className="text-xl md:text-2xl text-ocean-300 max-w-3xl mx-auto font-light leading-relaxed">
          Your portal to community services, environmental initiatives, and technological innovation.
        </p>
      </header>

      <Spotlight />
      
      <div className="mt-16 border-t border-ocean-800/50 pt-16">
        <CommunityEvents />
      </div>

      <div className="mt-16 border-t border-ocean-800/50 pt-16">
        <VolunteerMatcher />
      </div>
      
      <div className="glass-card p-1 bg-gradient-to-tr from-ocean-800/10 to-seafoam-green/10 mt-16">
        <Map resources={resources} />
      </div>

      <div className="mt-16 border-t border-ocean-800/50 pt-16">
        <Directory 
          resources={resources}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default Home;
