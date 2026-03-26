import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, MapPin, ArrowRight } from 'lucide-react';
import type { Event } from '../types';

const CommunityEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || '/api';
        const response = await fetch(`${apiUrl}/events`);
        if (!response.ok) {
          throw new Error('Failed to fetch events');
        }
        const data = await response.json();
        setEvents(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load events');
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (isLoading) {
    return (
      <section className="mb-20">
        <h2 className="heading-display text-3xl mb-8 flex items-center">
          <CalendarIcon className="w-8 h-8 mr-3 text-seafoam-green" />
          Community Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 glass-card animate-pulse bg-ocean-800/40 rounded-2xl" />
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return null; 
  }

  if (events.length === 0) {
    return null;
  }

  return (
    <section className="mb-20">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10 gap-4">
        <div>
          <h2 className="heading-display text-3xl mb-2 flex items-center">
            <CalendarIcon className="w-8 h-8 mr-3 text-seafoam-green" />
            Community Events
          </h2>
          <p className="text-ocean-400">Upcoming activities across Satellite Beach.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.slice(0, 3).map((event) => {
          const formattedDate = new Date(event.eventDate).toLocaleDateString(undefined, { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
          });

          return (
            <div key={event.id} className="glass-card p-6 flex flex-col h-full bg-gradient-to-b from-ocean-800/40 to-ocean-900/40 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-seafoam-green/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none group-hover:bg-seafoam-green/10 transition-colors duration-500"></div>
              
              <div className="z-10 flex flex-col h-full">
                <div className="flex items-center text-seafoam-green font-medium text-sm mb-3">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  {formattedDate}
                </div>
                
                <h3 className="heading-display text-xl mb-2 group-hover:text-ocean-100 transition-colors">{event.title}</h3>
                <p className="text-ocean-300/80 text-sm leading-relaxed mb-6 line-clamp-2 flex-grow">
                  {event.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-ocean-800/50">
                  <div className="flex items-center text-ocean-400 text-xs font-medium max-w-[60%] truncate">
                    <MapPin className="w-3 h-3 mr-1 flex-shrink-0" /> 
                    <span className="truncate">{event.resourceName}</span>
                  </div>
                  
                  <Link 
                    to={`/resource/${event.resourceId}`}
                    className="flex items-center text-sm font-semibold text-ocean-100 hover:text-ocean-500 transition-colors"
                  >
                    View Details <ArrowRight className="w-4 h-4 ml-1.5 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CommunityEvents;
