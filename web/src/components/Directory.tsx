import { Search, Filter, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Resource } from '../types';

interface DirectoryProps {
  resources: Resource[];
  search: string;
  setSearch: (s: string) => void;
  category: string;
  setCategory: (c: string) => void;
  isLoading: boolean;
}

const categories = ['', 'Educational & Youth Excellence', 'Environmental Stewardship & Resilience', 'Municipal Hub & Events'];

const Directory = ({ resources, search, setSearch, category, setCategory, isLoading }: DirectoryProps) => {
  return (
    <section>
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10 gap-6">
        <div>
          <h2 className="heading-display text-3xl mb-2">Resource Directory</h2>
          <p className="text-ocean-400">Find organizations and services in Satellite Beach.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group w-full sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ocean-400 group-focus-within:text-ocean-500 transition-colors" />
            <input
              type="text"
              placeholder="Search resources..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full glass bg-ocean-900/50 border-ocean-700 text-ocean-100 placeholder-ocean-500/50 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-ocean-500/50 focus:border-ocean-500 transition-all font-medium"
            />
          </div>

          <div className="relative group w-full sm:w-48">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ocean-400 group-focus-within:text-ocean-500 transition-colors" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full glass bg-ocean-900/50 border-ocean-700 text-ocean-100 rounded-xl py-3 pl-12 pr-10 focus:outline-none focus:ring-2 focus:ring-ocean-500/50 focus:border-ocean-500 transition-all appearance-none font-medium"
            >
              <option value="">All Categories</option>
              {categories.slice(1).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 glass-card animate-pulse bg-ocean-800/40 rounded-2xl" />
          ))}
        </div>
      ) : resources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div key={resource.id} className="glass-card p-6 flex flex-col h-full bg-gradient-to-b from-ocean-800/40 to-ocean-900/40 group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-seafoam-green bg-seafoam-green/10 px-3 py-1 rounded-full border border-seafoam-green/20">
                  {resource.category}
                </span>
              </div>
              
              <h3 className="heading-display text-xl mb-3 group-hover:text-ocean-500 transition-colors">{resource.name}</h3>
              <p className="text-ocean-300/80 text-sm leading-relaxed mb-6 flex-grow">{resource.description}</p>
              
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-ocean-800/50">
                {(resource.latitude && resource.longitude) ? (
                  <div className="flex items-center text-ocean-500/70 text-xs font-medium">
                    <MapPin className="w-3 h-3 mr-1" /> Mapped
                  </div>
                ) : <div />}
                
                <Link 
                  to={`/resource/${resource.id}`}
                  className="flex items-center text-sm font-semibold text-ocean-100 hover:text-ocean-500 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-4 glass rounded-3xl border-dashed border-2 border-ocean-700">
          <div className="w-20 h-20 mx-auto bg-ocean-800 rounded-full flex items-center justify-center mb-6">
            <Search className="w-10 h-10 text-ocean-500" />
          </div>
          <h3 className="heading-display text-2xl text-ocean-100 mb-2">No resources found</h3>
          <p className="text-ocean-400">Try adjusting your search or category filters.</p>
        </div>
      )}
    </section>
  );
};

export default Directory;
