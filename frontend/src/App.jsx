// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom'; // <-- ADDED THIS BACK
import Lenis from '@studio-freight/lenis';

// Components
import Preloader from './components/Preloader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Chatbot from './components/Chatbot';

// The Single Page
import Home from './pages/Home';

function App() {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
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
    <Router> {/* <-- WRAPPED THE APP IN ROUTER */}
      {!appReady && <Preloader onComplete={() => setAppReady(true)} />}
      
      <div className={`flex flex-col min-h-screen transition-opacity duration-1000 ${appReady ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
        <Navbar />
        <main className="flex-grow pt-20">
          <Home />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;