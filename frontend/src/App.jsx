// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';

// Components & Pages
import Preloader from './components/Preloader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Vlogs from './pages/Vlogs';
import Contact from './pages/Contact';


// Basic placeholders for the remaining pages
// const About = () => <div className="min-h-screen text-center bg-slate-50"><h1 className="text-4xl font-bold">About Us</h1></div>;
// const Vlogs = () => <div className="min-h-screen text-center bg-slate-50"><h1 className="text-4xl font-bold">Farmer Vlogs</h1></div>;
// const Contact = () => <div className="min-h-screen text-center bg-slate-50"><h1 className="text-4xl font-bold">Contact Us</h1></div>;

function App() {
  // Always start false so the animation plays on EVERY reload
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <Router>
      {/* 1. Preloader always renders first on reload */}
      {!appReady && <Preloader onComplete={() => setAppReady(true)} />}
      
      {/* 2. Main App wrapped in a fade-in container */}
      <div className={`flex flex-col min-h-screen transition-opacity duration-1000 ${appReady ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
        <Navbar />
        
        {/* Added pt-24 here so the fixed Navbar doesn't overlap the top of your pages */}
        <main className="flex-grow pt-24 bg-slate-50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/vlogs" element={<Vlogs />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;