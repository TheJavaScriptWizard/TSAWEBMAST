import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Submit from './pages/Submit';
import References from './pages/References';
import ResourceDetail from './pages/ResourceDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-ocean-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-dune-deep/20 blur-[100px] pointer-events-none" />

        <Navbar />
        
        <main className="flex-grow z-10 pt-24 pb-12 px-6 lg:px-12 max-w-7xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/submit" element={<Submit />} />
            <Route path="/references" element={<References />} />
            <Route path="/resource/:id" element={<ResourceDetail />} />
          </Routes>
        </main>

        <footer className="z-10 bg-ocean-900/80 backdrop-blur-md border-t border-ocean-800 py-8 text-center text-ocean-400 text-sm">
          <p className="max-w-3xl mx-auto px-4 mb-4 leading-relaxed font-medium">
            This website is a 2026 National TSA Conference Webmaster Competition Entry. All resources highlighted are available to residents within the Satellite Beach community.
          </p>
          <div className="flex justify-center space-x-6">
            <a href="/references" className="text-ocean-500 hover:text-ocean-300 transition-colors font-semibold">Reference Page & Compliance Documentation</a>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
