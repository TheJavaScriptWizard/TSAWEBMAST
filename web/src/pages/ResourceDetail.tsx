import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Calendar, Phone, Mail } from 'lucide-react';
import type { Resource } from '../types';

const ResourceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [resource, setResource] = useState<Resource | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || '/api';
        const response = await fetch(`${apiUrl}/resources/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch resource details');
        }
        const data = await response.json();
        setResource(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchResource();
    }
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center flex-col items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ocean-500 mb-4"></div>
        <p className="text-ocean-400">Loading profile...</p>
      </div>
    );
  }

  if (error || !resource) {
    return (
      <div className="text-center py-20">
        <h2 className="heading-display text-2xl text-red-500 mb-2">Error</h2>
        <p className="text-ocean-400 mb-6">{error || 'Resource not found'}</p>
        <Link to="/" className="inline-flex items-center px-4 py-2 glass rounded-lg hover:bg-ocean-800 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
      <Link to="/" className="inline-flex items-center text-ocean-400 hover:text-ocean-100 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Directory
      </Link>

      <div className="glass-card p-8 md:p-12 mb-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-seafoam-green/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none group-hover:bg-seafoam-green/20 transition-colors duration-700"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-seafoam-green bg-seafoam-green/10 px-3 py-1 rounded-full border border-seafoam-green/20 w-max">
              {resource.category}
            </span>
          </div>

          <h1 className="heading-display text-4xl md:text-5xl mb-4 group-hover:text-ocean-100 transition-colors text-white">{resource.name}</h1>
          <p className="text-xl text-ocean-300 mb-8 leading-relaxed max-w-3xl">
            {resource.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-ocean-700/50">
            {resource.address && (
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-ocean-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-ocean-100 mb-1">Location</h3>
                  <p className="text-ocean-400 text-sm">{resource.address}</p>
                  {resource.latitude && resource.longitude && (
                     <p className="text-ocean-500 text-xs mt-1">Coordinates: {resource.latitude.toFixed(4)}, {resource.longitude.toFixed(4)}</p>
                  )}
                </div>
              </div>
            )}
            
            {resource.hours && (
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-ocean-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-ocean-100 mb-1">Hours of Operation</h3>
                  <p className="text-ocean-400 text-sm">{resource.hours}</p>
                </div>
              </div>
            )}

            {resource.phone && (
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-ocean-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-ocean-100 mb-1">Phone</h3>
                  <p className="text-ocean-400 text-sm">{resource.phone}</p>
                </div>
              </div>
            )}

            {resource.email && (
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-ocean-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-ocean-100 mb-1">Email</h3>
                  <p className="text-ocean-400 text-sm">{resource.email}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {resource.details?.fullBiography && (
            <div className="glass-card p-8">
              <h2 className="heading-display text-2xl mb-6 flex items-center">
                About Us
              </h2>
              <div className="prose prose-invert prose-ocean max-w-none">
                <p className="text-ocean-300 leading-relaxed whitespace-pre-line">
                  {resource.details.fullBiography}
                </p>
              </div>
            </div>
          )}

          {resource.latitude && resource.longitude && (
            <div className="glass-card p-8 mt-8">
              <h2 className="heading-display text-2xl mb-6 flex items-center">
                Map & Directions
              </h2>
              <div className="rounded-xl overflow-hidden border border-ocean-700/50 h-80">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://www.google.com/maps?q=${resource.latitude},${resource.longitude}&output=embed`}
                ></iframe>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div className="glass-card p-8 bg-ocean-800/20 border-ocean-700/30">
            <h2 className="heading-display text-xl mb-6 flex items-center">
              <Calendar className="w-5 h-5 mr-3 text-seafoam-green" />
              Events
            </h2>
            
            {resource.events && resource.events.length > 0 ? (
              <div className="space-y-6">
                {resource.events.map((event) => (
                  <div key={event.id} className="group relative pl-4 border-l-2 border-ocean-700 hover:border-seafoam-green transition-colors">
                    <div className="absolute w-2 h-2 bg-seafoam-green rounded-full -left-[5px] top-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <h4 className="text-ocean-100 font-medium mb-1">{event.title}</h4>
                    <p className="text-ocean-500 text-xs mb-2">
                       {new Date(event.eventDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-ocean-400 text-sm leading-snug">
                      {event.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-ocean-400 text-sm italic">No upcoming events scheduled at this time.</p>
            )}
          </div>
        </div>
      </div>

      <footer className="mt-16 pt-8 border-t border-ocean-800 text-center pb-8">
         <p className="text-ocean-400 text-sm">
           Source information: <a href="https://satellitebeach.gov" className="text-ocean-500 hover:text-ocean-300 underline" target="_blank" rel="noreferrer">satellitebeach.gov</a> or official organization sites.
         </p>
      </footer>
    </div>
  );
};

export default ResourceDetail;
