import { Link, useLocation } from 'react-router-dom';
import { Compass, PlusCircle, Info, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Directory', path: '/', icon: <Compass className="w-4 h-4 mr-2" /> },
    { name: 'Suggest a Resource', path: '/submit', icon: <PlusCircle className="w-4 h-4 mr-2" /> },
    { name: 'References', path: '/references', icon: <Info className="w-4 h-4 mr-2" /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-ocean-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-500 to-dune-deep flex items-center justify-center text-ocean-900 font-display font-bold shadow-lg shadow-ocean-500/20 group-hover:scale-105 transition-transform duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white drop-shadow-md">
              <path d="M3 11a9 9 0 0 1 9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M3 15a5 5 0 0 1 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="4" cy="19" r="1.5" fill="currentColor"/>
              <path d="M8 20c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="heading-display text-xl hidden sm:block">Satellite Beach</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center text-sm font-medium transition-colors duration-300 ${
                isActive(link.path) 
                  ? 'text-ocean-500 text-glow' 
                  : 'text-ocean-300 hover:text-ocean-100'
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        <button 
          className="md:hidden text-ocean-300 hover:text-ocean-100 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className={`md:hidden absolute top-20 left-0 right-0 glass border-t border-ocean-700/50 flex flex-col shadow-2xl transition-all duration-300 origin-top overflow-hidden ${isOpen ? 'scale-y-100 opacity-100 py-4' : 'scale-y-0 opacity-0 h-0'}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={`flex items-center px-8 py-4 font-medium ${
              isActive(link.path) ? 'text-ocean-500 bg-ocean-800/50' : 'text-ocean-300 hover:bg-ocean-800/30'
            }`}
          >
            {link.icon}
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
