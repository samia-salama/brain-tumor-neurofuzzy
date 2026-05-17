import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router';
import { Brain, Activity, Sparkles } from 'lucide-react';
import ClassificationPage from './components/ClassificationPage';
import VisualizationPage from './components/VisualizationPage';
import ParticleBackground from './components/ParticleBackground';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-gray-900/30 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50 animate-pulse">
              <Brain className="w-7 h-7 text-white" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl blur-lg opacity-50 animate-pulse"></div>
            </div>
            <div>
              <div className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Brain Tumor AI Classifier
              </div>
              <div className="text-xs text-cyan-300/70 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                IT2 Fuzzy Neural Network
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Link to="/">
              <button className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                location.pathname === '/'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50 border border-cyan-400/50'
                  : 'text-cyan-300 hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400/50'
              }`}>
                <Activity className="w-4 h-4" />
                Classify
              </button>
            </Link>
            <Link to="/visualize">
              <button className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                location.pathname === '/visualize'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/50 border border-purple-400/50'
                  : 'text-purple-300 hover:bg-purple-500/10 border border-purple-500/20 hover:border-purple-400/50'
              }`}>
                <Sparkles className="w-4 h-4" />
                Model Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-purple-950 relative overflow-hidden">
        <ParticleBackground />
        <Navigation />
        <div className="pt-20 relative z-10">
          <Routes>
            <Route path="/" element={<ClassificationPage />} />
            <Route path="/visualize" element={<VisualizationPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
