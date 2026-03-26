import { ExternalLink, Building, Music, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const spotlitResources = [
  {
    id: 1,
    title: 'Satellite High School Music Program',
    description: 'Elite "Orchestra of Distinction" featuring five tiers of instruction.',
    icon: <Music className="w-8 h-8 text-yellow-400" />,
    gradient: 'from-amber-500/20 to-orange-600/20',
    border: 'border-amber-500/30'
  },
  {
    id: 5,
    title: 'Sustainability Board',
    description: 'Municipal board offering free solar assessments and implementing the Satellite Beach Sustainability Action Plan.',
    icon: <Sun className="w-8 h-8 text-seafoam-green" />,
    gradient: 'from-seafoam-green/20 to-dune-deep/20',
    border: 'border-seafoam-green/30'
  },
  {
    id: 8,
    title: 'David R. Schechter Community Center',
    description: 'The administrative heart of Satellite Beach recreation, hosting classes, sports, and city events.',
    icon: <Building className="w-8 h-8 text-indigo-400" />,
    gradient: 'from-indigo-500/20 to-purple-600/20',
    border: 'border-indigo-500/30'
  }
];

const Spotlight = () => {
  return (
    <section className="mb-16">
      <div className="text-center mb-10 animation-fade-in-up">
        <h2 className="heading-display text-3xl md:text-4xl mb-4">Community Spotlight</h2>
        <p className="text-ocean-400 max-w-2xl mx-auto">Highlighting organizations that are making a significant impact in Satellite Beach.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {spotlitResources.map((item, idx) => (
          <div 
            key={item.title} 
            className={`glass-card p-8 bg-gradient-to-br ${item.gradient} ${item.border} flex flex-col justify-between`}
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            <div>
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-6 shadow-lg">
                {item.icon}
              </div>
              <h3 className="heading-display text-xl mb-3 text-ocean-100">{item.title}</h3>
              <p className="text-ocean-300 text-sm leading-relaxed mb-6">{item.description}</p>
            </div>
            
            <Link 
              to={`/resource/${item.id}`}
              className="flex items-center text-sm font-medium text-ocean-400 hover:text-ocean-100 transition-colors w-max group"
            >
              Learn more <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Spotlight;
