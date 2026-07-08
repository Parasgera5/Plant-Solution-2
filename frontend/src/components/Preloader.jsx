// frontend/src/components/Preloader.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const sunRef = useRef(null);
  const waterRef = useRef(null);
  const plantRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // 1. Initialize GSAP Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        // Fade out the entire preloader container and trigger the app render
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 1,
          onComplete: onComplete
        });
      }
    });

    // 2. The Animation Sequence
    tl.to(textRef.current, { opacity: 1, duration: 1, text: "Planting the seed..." })
      // Sun rises (Day cycle)
      .to(sunRef.current, { y: -100, opacity: 1, duration: 1.5, ease: "power2.out" }, "+=0.5")
      .to(textRef.current, { text: "Providing sunlight..." }, "<")
      
      // Watering sequence
      .to(waterRef.current, { opacity: 1, y: 50, duration: 1, ease: "bounce.out" })
      .to(textRef.current, { text: "Watering the soil..." }, "<")
      .to(waterRef.current, { opacity: 0, duration: 0.5 }) // Water disappears into soil
      
      // Plant grows
      .to(plantRef.current, { scaleY: 1, opacity: 1, duration: 2, ease: "elastic.out(1, 0.3)" })
      .to(textRef.current, { text: "Ready to harvest." }, "<")
      
      // Hold for a moment before finishing
      .to({}, { duration: 1 });

  }, [onComplete]);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-green/10 overflow-hidden"
    >
      {/* Sky/Background representation */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900 to-black opacity-20"></div>

      <div className="relative w-64 h-64 flex items-end justify-center">
        {/* The Sun */}
        <div 
          ref={sunRef} 
          className="absolute top-20 left-10 w-16 h-16 bg-yellow-400 rounded-full opacity-0"
          style={{ boxShadow: '0 0 40px 10px rgba(250, 204, 21, 0.5)' }}
        ></div>

        {/* The Water Droplet */}
        <div 
          ref={waterRef}
          className="absolute top-0 w-8 h-8 bg-blue-400 opacity-0 rounded-b-full rounded-tr-full transform rotate-45"
        ></div>

        {/* The Plant (Scales up from the bottom) */}
        <div 
          ref={plantRef}
          className="w-4 bg-green-600 rounded-t-full opacity-0 origin-bottom"
          style={{ height: '120px', transform: 'scaleY(0)' }}
        >
          {/* Leaves */}
          <div className="absolute top-4 -left-6 w-8 h-4 bg-green-500 rounded-full transform -rotate-45"></div>
          <div className="absolute top-10 -right-6 w-8 h-4 bg-green-500 rounded-full transform rotate-45"></div>
        </div>

        {/* The Soil / Ground */}
        <div className="absolute -bottom-4 w-48 h-8 bg-amber-900 rounded-full"></div>
      </div>

      {/* Dynamic Text */}
      <div 
        ref={textRef} 
        className="mt-12 text-2xl font-semibold text-green-900 opacity-0 tracking-widest"
      >
        Initializing...
      </div>
    </div>
  );
};

export default Preloader;