import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Silk from './components/Silk';
import ShinyText from './components/ShinyText';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Collections from './pages/Collections';
import About from './pages/About';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.215, 0.610, 0.355, 1.000] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl bg-black/40"
    >
      <div className="container mx-auto px-8 py-6 flex items-center justify-between">
        <Link to="/">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-16 h-16 flex items-center justify-center">
              <img src="/logo.png" alt="The Curator" className="w-full h-full object-contain" />
            </div>
            <ShinyText
              text="THE CURATOR"
              speed={3}
              className="text-2xl font-black tracking-tighter"
            />
          </motion.div>
        </Link>

        <nav className="flex items-center gap-8">
          {[
            { name: 'Discover', path: '/discover' },
            { name: 'Collections', path: '/collections' },
            { name: 'About', path: '/about' }
          ].map((item, i) => (
            <Link key={item.name} to={item.path}>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="text-sm font-semibold text-white/40 hover:text-white transition-colors relative group"
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-300 ${isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                />
              </motion.div>
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white overflow-hidden">
        {/* Silk shader background */}
        <div className="fixed inset-0 z-0">
          <Silk
            speed={2}
            scale={1.2}
            color="#1a0b2e"
            noiseIntensity={1.2}
            rotation={0.3}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10">
          <Header />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
