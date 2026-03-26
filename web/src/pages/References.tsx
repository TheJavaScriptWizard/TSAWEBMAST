import { Download, CheckCircle2 } from 'lucide-react';

const References = () => {
  const libraries = [
    { name: 'React', usage: 'Core UI Framework', link: 'https://react.dev/' },
    { name: 'Vite', usage: 'Build Tool and Dev Server', link: 'https://vitejs.dev/' },
    { name: 'Tailwind CSS', usage: 'Utility-first styling system (Custom config, no templates)', link: 'https://tailwindcss.com/' },
    { name: 'React Router', usage: 'Client-side routing', link: 'https://reactrouter.com/' },
    { name: 'Leaflet & React-Leaflet', usage: 'Interactive map rendering', link: 'https://react-leaflet.js.org/' },
    { name: 'Lucide React', usage: 'SVG Icons', link: 'https://lucide.dev/' },
    { name: 'Go (Golang)', usage: 'High-performance backend API', link: 'https://go.dev/' },
    { name: 'PostgreSQL', usage: 'Relational database with Full-Text Search', link: 'https://www.postgresql.org/' },
    { name: 'Redis', usage: 'In-memory data structure store for caching', link: 'https://redis.io/' },
    { name: 'Docker', usage: 'Containerization and environment portability', link: 'https://docs.docker.com/' },
    { name: 'Nginx', usage: 'Reverse proxy for serving application', link: 'https://nginx.org/' },
  ];

  const stockImages = [
    { name: 'OpenStreetMap', link: 'https://www.openstreetmap.org/', usage: 'Map Tile Data' }
  ];

  const dataSources = [
    { name: 'City of Satellite Beach Official Website', link: 'https://satellitebeach.gov', usage: 'Municipal Data and Hours' },
    { name: 'Satellite High School Official Site', link: 'https://www.brevardschools.org/SatelliteJRSR', usage: 'Music Program Details' },
    { name: 'Sea Turtle Preservation Society', link: 'https://seaturtlespacecoast.org', usage: 'Wildlife Conservation Info' },
    { name: 'Surfrider Foundation - Space Coast', link: 'https://spacecoast.surfrider.org', usage: 'Advocacy and Beach Cleanup Data' },
    { name: 'Boy Scouts of America', link: 'https://www.scouting.org', usage: 'Troop 323 Information' }
  ];

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up space-y-12">
      
      <div className="text-center">
        <h1 className="heading-display text-4xl mb-4">References & Compliance</h1>
        <p className="text-ocean-400">Documentation required for Technology Student Association (TSA) compliance.</p>
      </div>

      <div className="glass p-8 rounded-3xl border border-seafoam-green/30 bg-gradient-to-br from-dune-dark/50 to-ocean-900/50">
        <h2 className="heading-display text-2xl text-seafoam-green mb-4 flex items-center">
          <CheckCircle2 className="w-6 h-6 mr-3" /> Mandatory Statement
        </h2>
        <p className="text-ocean-100 text-lg italic leading-relaxed font-serif">
          "I affirm that the website was built entirely from scratch without the use of content management systems, website builders, or pre-designed UI templates. All customized designs and architectural decisions were made by the developer."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl">
            <h2 className="heading-display text-2xl mb-6 border-b border-ocean-700/50 pb-4">Judging Resources (Documentation)</h2>
            <ul className="space-y-4">
              {libraries.map(lib => (
                <li key={lib.name}>
                  <a href={lib.link} target="_blank" rel="noreferrer" className="font-bold text-ocean-100 hover:text-ocean-500 transition-colors">
                    {lib.name}
                  </a>
                  <p className="text-sm text-ocean-400">{lib.usage}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass p-8 rounded-3xl">
            <h2 className="heading-display text-2xl mb-6 border-b border-ocean-700/50 pb-4">Data Sources</h2>
            <ul className="space-y-4">
              {dataSources.map(source => (
                <li key={source.name}>
                  <a href={source.link} target="_blank" rel="noreferrer" className="font-bold text-ocean-500 hover:text-ocean-300 transition-colors">
                    {source.name}
                  </a>
                  <p className="text-sm text-ocean-400">{source.usage}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl">
            <h2 className="heading-display text-2xl mb-6 border-b border-ocean-700/50 pb-4">Stock Media & Assets</h2>
            <ul className="space-y-4">
              {stockImages.map(img => (
                <li key={img.name}>
                  <a href={img.link} target="_blank" rel="noreferrer" className="font-bold text-ocean-500 hover:text-ocean-300 transition-colors">
                    {img.name}
                  </a>
                  <p className="text-sm text-ocean-400">{img.usage}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass p-8 rounded-3xl bg-gradient-to-br from-ocean-800/20 to-ocean-700/20">
            <h2 className="heading-display text-2xl mb-6">Required Documentation</h2>
            <div className="space-y-4">
              <a 
                href="/Work_Log.pdf" 
                download
                className="flex items-center justify-between p-4 bg-ocean-900/50 rounded-xl hover:bg-ocean-800 transition-colors group"
              >
                <div className="flex items-center">
                  <span className="font-medium text-ocean-100">Work_Log.pdf</span>
                </div>
                <Download className="w-5 h-5 text-ocean-500 group-hover:scale-110 transition-transform" />
              </a>

              <a 
                href="/Student_Copyright_Checklist.pdf" 
                download
                className="flex items-center justify-between p-4 bg-ocean-900/50 rounded-xl hover:bg-ocean-800 transition-colors group"
              >
                <div className="flex items-center">
                  <span className="font-medium text-ocean-100">Student_Copyright_Checklist.pdf</span>
                </div>
                <Download className="w-5 h-5 text-ocean-500 group-hover:scale-110 transition-transform" />
              </a>

            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default References;
