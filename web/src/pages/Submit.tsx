import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const Submit = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    website: '',
    latitude: '',
    longitude: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const categories = ['Technology', 'Environment', 'Support', 'Education', 'Healthcare', 'Culture'];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.category) newErrors.category = 'Please select a category';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    else if (formData.description.length < 20) newErrors.description = 'Description must be at least 20 characters';
    
    if (formData.website && !/^https?:\/\/.+/.test(formData.website)) {
      newErrors.website = 'Website must be a valid URL starting with http:// or https://';
    }

    if (formData.latitude && isNaN(Number(formData.latitude))) newErrors.latitude = 'Latitude must be a number';
    if (formData.longitude && isNaN(Number(formData.longitude))) newErrors.longitude = 'Longitude must be a number';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const payload = {
        ...formData,
        latitude: formData.latitude ? parseFloat(formData.latitude) : 0,
        longitude: formData.longitude ? parseFloat(formData.longitude) : 0,
      };

      const apiUrl = import.meta.env.VITE_API_URL || '/api';
      const response = await fetch(`${apiUrl}/resources`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Server Validation Failed');
      }

      setSubmitStatus('success');
      setFormData({ name: '', category: '', description: '', website: '', latitude: '', longitude: '' });
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in-up">
      <div className="text-center mb-10">
        <h1 className="heading-display text-4xl mb-4">Suggest a Resource</h1>
        <p className="text-ocean-400">Help us expand the Satellite Beach directory by submitting an organization, service, or center.</p>
      </div>

      <div className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-ocean-500/5 rounded-full blur-3xl pointer-events-none" />
        
        {submitStatus === 'success' && (
          <div className="mb-8 p-4 bg-seafoam-green/10 border border-seafoam-green/30 text-seafoam-green rounded-xl flex items-center">
            <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p>Thank you! Your resource has been submitted successfully and added to the directory.</p>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl flex items-center">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p>Failed to submit resource. Please check the form and try again.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-ocean-300 mb-2">Organization Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full bg-ocean-900/50 border ${errors.name ? 'border-red-500 shadow-sm shadow-red-500/20' : 'border-ocean-700/50 focus:border-ocean-500'} text-ocean-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-ocean-500 transition-all`}
                placeholder="e.g. Satellite Beach Library"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-ocean-300 mb-2">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className={`w-full bg-ocean-900/50 border ${errors.category ? 'border-red-500 shadow-sm shadow-red-500/20' : 'border-ocean-700/50 focus:border-ocean-500'} text-ocean-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-ocean-500 transition-all appearance-none`}
              >
                <option value="">Select a category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean-300 mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={4}
              className={`w-full bg-ocean-900/50 border ${errors.description ? 'border-red-500 shadow-sm shadow-red-500/20' : 'border-ocean-700/50 focus:border-ocean-500'} text-ocean-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-ocean-500 transition-all resize-none`}
              placeholder="Provide details about the organization..."
            />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean-300 mb-2">Website</label>
            <input
              type="text"
              value={formData.website}
              onChange={(e) => setFormData({...formData, website: e.target.value})}
              className={`w-full bg-ocean-900/50 border ${errors.website ? 'border-red-500 shadow-sm shadow-red-500/20' : 'border-ocean-700/50 focus:border-ocean-500'} text-ocean-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-ocean-500 transition-all`}
              placeholder="https://..."
            />
            {errors.website && <p className="text-red-400 text-xs mt-1">{errors.website}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-ocean-300 mb-2">Latitude (Optional)</label>
              <input
                type="text"
                value={formData.latitude}
                onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                className={`w-full bg-ocean-900/50 border ${errors.latitude ? 'border-red-500 shadow-sm shadow-red-500/20' : 'border-ocean-700/50 focus:border-ocean-500'} text-ocean-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-ocean-500 transition-all`}
                placeholder="28.5381"
              />
              {errors.latitude && <p className="text-red-400 text-xs mt-1">{errors.latitude}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-ocean-300 mb-2">Longitude (Optional)</label>
              <input
                type="text"
                value={formData.longitude}
                onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                className={`w-full bg-ocean-900/50 border ${errors.longitude ? 'border-red-500 shadow-sm shadow-red-500/20' : 'border-ocean-700/50 focus:border-ocean-500'} text-ocean-100 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-ocean-500 transition-all`}
                placeholder="-81.3789"
              />
              {errors.longitude && <p className="text-red-400 text-xs mt-1">{errors.longitude}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-ocean-500 to-seafoam-green text-ocean-900 font-bold text-lg py-4 rounded-xl shadow-lg shadow-ocean-500/20 hover:shadow-ocean-500/40 hover:-translate-y-0.5 transition-all flex justify-center items-center group font-display"
          >
            {isSubmitting ? (
              <span className="flex items-center">Processing <span className="animate-pulse ml-1">...</span></span>
            ) : (
              <span className="flex items-center">Submit Resource <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Submit;
