import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Check, Briefcase, Heart, BookOpen, Cpu, Leaf, ChevronRight, ArrowRight } from 'lucide-react';
import type { Resource } from '../types';

const SKILLS = [
  { id: 'music', label: 'Music & Education', icon: BookOpen },
  { id: 'solar', label: 'Solar & Environment', icon: Leaf },
  { id: 'recreation', label: 'Recreation & Sports', icon: Heart },
  { id: 'youth', label: 'Youth Leadership', icon: Cpu },
  { id: 'beach', label: 'Beach Conservation', icon: Briefcase },
];

const VolunteerMatcher = () => {
  const [step, setStep] = useState(1);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [matches, setMatches] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  const handleMatch = async () => {
    if (selectedSkills.length === 0) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || '/api';
      const response = await fetch(`${apiUrl}/match`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ skills: selectedSkills }),
      });
      
      if (!response.ok) throw new Error('Failed to find matches');
      
      const data = await response.json();
      setMatches(data || []);
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setSelectedSkills([]);
    setMatches([]);
    setError('');
  };

  return (
    <section className="mb-20">
      <div className="glass-card p-8 md:p-12 relative overflow-hidden bg-gradient-to-br from-ocean-900/80 to-dune-dark/80 border-ocean-700/50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ocean-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-seafoam-green/5 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-16 h-16 mx-auto bg-ocean-800 rounded-full flex items-center justify-center mb-6 ring-4 ring-ocean-900">
              <Target className="w-8 h-8 text-ocean-500" />
            </div>
            <h2 className="heading-display text-4xl mb-4 text-white">Find Your Fit</h2>
            <p className="text-ocean-300 text-lg max-w-2xl mx-auto">
              {step === 1 
                ? "Select the skills and interests you'd like to share with the Satellite Beach community, and we'll match you with organizations that need your help."
                : "Based on your selections, here are the organizations where you can make the biggest impact."}
            </p>
          </div>

          <div className="bg-ocean-900/60 p-6 md:p-8 rounded-3xl border border-ocean-700/50 shadow-2xl backdrop-blur-sm">
            {step === 1 ? (
              <div className="animate-fade-in-up">
                <h3 className="text-ocean-100 font-semibold mb-6 flex items-center text-lg">
                  <span className="w-8 h-8 rounded-full bg-seafoam-green/20 text-seafoam-green flex items-center justify-center mr-3 text-sm">1</span>
                  What are your interests?
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {SKILLS.map((skill) => {
                    const Icon = skill.icon;
                    const isSelected = selectedSkills.includes(skill.id);
                    return (
                      <button
                        key={skill.id}
                        onClick={() => toggleSkill(skill.id)}
                        className={`flex items-center p-4 rounded-xl border transition-all duration-200 text-left ${
                          isSelected 
                            ? 'bg-ocean-800/80 border-ocean-500 text-ocean-100 shadow-lg shadow-ocean-500/10' 
                            : 'bg-ocean-800/40 border-ocean-700/50 text-ocean-400 hover:bg-ocean-800 hover:border-ocean-600 hover:text-ocean-300'
                        }`}
                      >
                        <div className={`mr-4 ${isSelected ? 'text-ocean-500' : 'text-ocean-500/50'}`}>
                          {isSelected ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                        </div>
                        <span className="font-medium text-sm">{skill.label}</span>
                      </button>
                    );
                  })}
                </div>

                {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}

                <div className="flex justify-center border-t border-ocean-800/80 pt-8 mt-4">
                  <button
                    onClick={handleMatch}
                    disabled={selectedSkills.length === 0 || isLoading}
                    className={`flex items-center px-8 py-3 rounded-full font-bold transition-all ${
                      selectedSkills.length === 0 || isLoading
                        ? 'bg-ocean-800 text-ocean-500/30 cursor-not-allowed'
                        : 'bg-ocean-100 text-ocean-900 hover:bg-white hover:shadow-xl hover:shadow-ocean-100/20 hover:-translate-y-0.5'
                    }`}
                  >
                    {isLoading ? 'Finding Matches...' : 'Find Organizations'}
                    {!isLoading && <ChevronRight className="w-5 h-5 ml-2" />}
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-fade-in-up">
                <h3 className="text-ocean-100 font-semibold mb-6 flex items-center text-lg">
                  <span className="w-8 h-8 rounded-full bg-ocean-500/20 text-ocean-500 flex items-center justify-center mr-3 text-sm">2</span>
                  Your Top Matches
                </h3>

                <div className="space-y-4 mb-8">
                  {matches.length > 0 ? (
                    matches.map((resource) => (
                      <div key={resource.id} className="bg-ocean-800/60 p-5 rounded-2xl border border-ocean-700 hover:border-ocean-500/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="text-lg font-bold text-ocean-100">{resource.name}</h4>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-seafoam-green bg-seafoam-green/10 px-2 py-0.5 rounded-full border border-seafoam-green/20">
                              {resource.category}
                            </span>
                          </div>
                          <p className="text-ocean-400 text-sm line-clamp-1">{resource.description}</p>
                        </div>
                        
                        <Link 
                          to={`/resource/${resource.id}`}
                          className="flex-shrink-0 flex items-center px-4 py-2 bg-ocean-700/50 hover:bg-ocean-600 text-ocean-100 rounded-lg transition-colors text-sm font-medium"
                        >
                          View Profile <ArrowRight className="w-4 h-4 ml-2 opacity-70" />
                        </Link>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-ocean-800/40 rounded-2xl border border-dashed border-ocean-700">
                      <p className="text-ocean-400">No perfect matches found. Try selecting different skills!</p>
                    </div>
                  )}
                </div>

                <div className="flex justify-center border-t border-ocean-800/80 pt-8 mt-4">
                  <button
                    onClick={resetForm}
                    className="text-ocean-400 hover:text-ocean-100 transition-colors font-medium text-sm flex items-center"
                  >
                    Start Over
                  </button>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VolunteerMatcher;
