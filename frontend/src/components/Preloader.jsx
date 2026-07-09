// frontend/src/components/Preloader.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const sunRef = useRef(null);
  const treeRef = useRef(null);
  const leaf1Ref = useRef(null);
  const leaf2Ref = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, { opacity: 0, duration: 0.5, onComplete });
      }
    });

    // Faster, organic growth sequence
    tl.to(sunRef.current, { y: -60, opacity: 1, duration: 0.8, ease: "back.out(1.7)" })
      .to(treeRef.current, { scaleY: 1, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.4")
      .to(leaf1Ref.current, { scale: 1, opacity: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" }, "-=0.3")
      .to(leaf2Ref.current, { scale: 1, opacity: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" }, "-=0.3")
      .to({}, { duration: 0.3 }); // Short pause before hiding

  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50">
      <div className="relative w-48 h-48 flex items-end justify-center">
        
        {/* Sun */}
        <div ref={sunRef} className="absolute top-10 left-8 w-12 h-12 bg-yellow-400 rounded-full opacity-0" style={{ boxShadow: '0 0 30px 10px rgba(250, 204, 21, 0.4)' }}></div>

        {/* SVG Tree/Plant */}
        <svg viewBox="0 0 100 100" className="w-24 h-32 overflow-visible z-10">
          {/* Stem growing up */}
          <path 
            ref={treeRef} 
            d="M50,100 C50,70 40,50 50,10" 
            fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" 
            className="origin-bottom opacity-0" style={{ transform: 'scaleY(0)' }} 
          />
          {/* Left Leaf */}
          <path 
            ref={leaf1Ref} 
            d="M48,60 C30,60 20,40 48,40 C48,40 45,55 48,60 Z" 
            fill="#22c55e" className="origin-bottom-right opacity-0" style={{ transform: 'scale(0)' }} 
          />
          {/* Right Leaf */}
          <path 
            ref={leaf2Ref} 
            d="M52,45 C70,45 80,25 52,25 C52,25 55,40 52,45 Z" 
            fill="#4ade80" className="origin-bottom-left opacity-0" style={{ transform: 'scale(0)' }} 
          />
        </svg>

        {/* Soil */}
        <div className="absolute -bottom-2 w-32 h-6 bg-amber-900 rounded-full"></div>
      </div>
      
      <div className="mt-8 text-xl font-bold text-green-800 tracking-widest animate-pulse">
        Kisan Alert...
      </div>
    </div>
  );
};

export default Preloader;