// frontend/src/pages/Home.jsx
import { useEffect } from 'react';
import { Target, Lightbulb, ShieldCheck, ArrowRight, BookOpen, MessageSquare, Play, Clock, User, Sprout, CloudRain, Stethoscope, Search, Activity, Droplets, ArrowDown } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import useAppState from '../store/useAppState';

// Modular Services
import DiseaseDetection from '../components/services/DiseaseDetection';
import PlantId from '../components/services/PlantId';
import CarePlan from '../components/services/CarePlan';
import SmartCrop from '../components/services/SmartCrop';
import Alerts from '../components/services/Alerts';

const Home = () => {
  const { user } = useAuthStore();
  const { activeTab, setActiveTab } = useAppState(); 
  
  const sectionIds = ['home', 'about', 'how-it-works', 'services', 'ai-workspace', 'vlogs', 'encyclopedia', 'contact'];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.history.replaceState(null, null, `#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' } 
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    // GLOBAL BACKGROUND: The stunning agricultural hero image
    <div 
      className="w-full min-h-screen relative bg-fixed bg-center bg-cover" 
      style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
    >
      {/* Heavy gradient overlay to ensure text is readable over the bright image */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 fixed pointer-events-none z-0"></div>

      <div className="relative z-10 w-full pb-20 pt-10">
        
        {/* ================= 1. HERO SECTION ================= */}
        <section id="home" className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center scroll-mt-24">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-xl border border-white/20 text-green-100 px-5 py-2 rounded-full text-sm font-bold mb-6 shadow-2xl">
            <ShieldCheck className="w-5 h-5 text-green-400" />
            <span>Empowering Farmers, Nurseries & Communities</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tight leading-tight mb-6 max-w-5xl drop-shadow-2xl">
            Smarter Growing. <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">Better Yields.</span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-md bg-black/30 p-5 rounded-3xl backdrop-blur-md border border-white/10">
            A voice-and-SMS agricultural intelligence platform combining satellite data, hyper-local weather, and Gemini AI diagnostics.
          </p>
          
          <button onClick={() => document.getElementById('ai-workspace').scrollIntoView({ behavior: 'smooth' })} className="bg-green-600/90 backdrop-blur-md border border-green-400/50 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-green-500 shadow-2xl shadow-green-900/50 transition-all flex items-center space-x-3 hover:scale-105">
            <span>Launch AI Tools</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </section>

        {/* ================= 2. ABOUT ================= */}
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Premium Dark Glassmorphism */}
            <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] shadow-2xl hover:bg-black/50 transition-colors">
              <div className="w-16 h-16 bg-red-500/20 border border-red-500/30 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-red-400" />
              </div>
              <h2 className="text-4xl font-bold mb-6 text-white">The Challenge</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                Farmers face crop failure from unpredictable monsoons and a lack of data-driven guidance — crop choices are based on habit rather than soil health, groundwater depth, or rainfall data.
              </p>
            </div>
            
            <div className="bg-green-950/40 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] shadow-2xl hover:bg-green-950/50 transition-colors">
              <div className="w-16 h-16 bg-green-500/30 border border-green-400/30 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-green-300" />
              </div>
              <h2 className="text-4xl font-bold mb-6 text-white">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                Build a voice-and-SMS intelligence platform in Indic languages. We combine smart crop recommendations, real-time localized weather alerts, and AI health logging connected to Rythu Seva Kendras.
              </p>
            </div>
          </div>
        </section>

        {/* ================= 3. HOW IT WORKS (VISUAL GUIDE) ================= */}
        <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white drop-shadow-lg">How We Ease Your Work</h2>
            <p className="mt-6 text-lg text-white/90 bg-white/10 backdrop-blur-xl inline-block px-8 py-3 rounded-full border border-white/20 shadow-xl">A simple, 3-step process to better harvests.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                step: "01", title: "Snap & Log", desc: "Upload a photo of a sick plant or record a voice note in your local dialect.",
                img: "/images/step-1.jpg"
              },
              { 
                step: "02", title: "AI Diagnostics", desc: "Our Gemini Multimodal AI instantly cross-references the image with local satellite weather.",
                img: "/images/step-2.jpg"
              },
              { 
                step: "03", title: "Action & Yield", desc: "Receive an immediate, hyper-local care plan or SMS alert to save your crop.",
                img: "/images/step-3.jpg"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col group hover:-translate-y-2 transition-transform duration-300">
                <div className="h-56 overflow-hidden relative border-b border-white/20">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-green-500 text-white w-12 h-12 flex items-center justify-center rounded-2xl font-black text-xl shadow-lg">{item.step}</div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 4. PLATFORM SERVICES ================= */}
        <section id="services" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-white drop-shadow-lg">Core Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Sprout/>, title: "Smart Crop Engine", desc: "Open-Meteo satellite data recommends resilient crops for your exact coordinates.", color: "green" },
              { icon: <CloudRain/>, title: "Voice & SMS Alerts", desc: "Real-time dry-spell alerts via Twilio and Vapi voice infrastructure in Indic languages.", color: "blue" },
              { icon: <Stethoscope/>, title: "Rythu Seva Integration", desc: "Log health via photo/voice. Severe cases escalate to Rythu Seva Kendras automatically.", color: "red" },
              { icon: <Search/>, title: "Plant Identification", desc: "Snap a photo to instantly learn a plant's name, edibility, and medicinal advantages.", color: "amber" },
              { icon: <Activity/>, title: "Disease Detection", desc: "Understand root causes of infections, measure severity, and get immediate cures.", color: "purple" },
              { icon: <Droplets/>, title: "Localized Care Plans", desc: "Generate a hyper-local care schedule validating if your environment is suitable.", color: "teal" }
            ].map((srv, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl hover:bg-white/20 transition-all group cursor-pointer">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg bg-white/10 border border-white/20 text-${srv.color}-400 group-hover:bg-${srv.color}-500 group-hover:text-white transition-colors duration-300`}>
                  <div className="w-8 h-8">{srv.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{srv.title}</h3>
                <p className="text-gray-300 font-medium leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 5. AI WORKSPACE (Light Glassmorphism for inputs) ================= */}
{/* ================= 5. AI WORKSPACE (Light Glassmorphism for inputs) ================= */}
        <section id="ai-workspace" className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[3rem] shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden">
            
            <div className="flex border-b border-gray-200 bg-white/50 overflow-x-auto no-scrollbar backdrop-blur-md p-2 gap-2">
              
              {/* Render Standard Tabs for everyone */}
              {['disease', 'identify', 'care', 'smart-crop'].map((tab) => (
                <button 
                  key={tab} onClick={() => setActiveTab(tab)} 
                  className={`flex-1 min-w-[180px] py-4 px-6 font-bold rounded-2xl whitespace-nowrap transition-all ${activeTab === tab ? 'bg-green-600 text-white shadow-md' : 'text-green-950 hover:bg-green-100/50'}`}
                >
                  {tab.replace('-', ' ').toUpperCase()}
                </button>
              ))}

              {/* ONLY RENDER ALERTS TAB IF USER IS EXPERT OR ADMIN */}
              {user && (user.role === 'expert' || user.role === 'admin') && (
                <button 
                  onClick={() => setActiveTab('alerts')} 
                  className={`flex-1 min-w-[180px] py-4 px-6 font-bold rounded-2xl whitespace-nowrap transition-all ${activeTab === 'alerts' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-900 hover:bg-blue-100/50'}`}
                >
                  BROADCAST ALERTS
                </button>
              )}
            </div>

            <div className="p-6 md:p-12 min-h-[500px]">
              {/* Security check: If persistent state is 'alerts' but user isn't allowed, show Disease instead */}
              {activeTab === 'alerts' && (!user || (user.role !== 'expert' && user.role !== 'admin')) ? (
                <DiseaseDetection /> 
              ) : (
                <>
                  {activeTab === 'disease' && <DiseaseDetection />}
                  {activeTab === 'identify' && <PlantId />}
                  {activeTab === 'care' && <CarePlan />}
                  {activeTab === 'smart-crop' && <SmartCrop />}
                  {activeTab === 'alerts' && <Alerts />}
                </>
              )}
            </div>
          </div>
        </section>
        {/* ================= 6. VLOGS & RECOVERY JOURNEY ================= */}
        <section id="vlogs" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-black text-white drop-shadow-lg mb-4">The Journey to Recovery</h2>
            <p className="text-lg text-white/90 bg-black/40 backdrop-blur-xl inline-block px-8 py-3 rounded-full border border-white/20">See how Kisan Alert transforms diseased plants into healthy harvests.</p>
          </div>

          {/* Plant Recovery Journey Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {[
              { title: "Identified Problem", img: "/images/diseased-leaf.jpg", color: "red" },
              { title: "AI Guided Care", img: "/images/curing-process.jpg", color: "amber" },
              { title: "Healthy Harvest", img: "/images/healthy-harvest.jpg", color: "green" }
            ].map((stage, i) => (
              <div key={i} className="relative group rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl h-80">
                <img src={stage.img} alt={stage.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className={`absolute inset-0 bg-gradient-to-t from-${stage.color}-900/80 to-transparent flex items-end p-6`}>
                  <h3 className="text-white font-bold text-2xl drop-shadow-md">{stage.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-8 border-t border-white/20 pt-16">
            <h2 className="text-4xl font-black text-white drop-shadow-lg mb-4">Farmer Vlogs & Insights</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "How I saved my Wheat crop using AI", img: "/images/wheat.jpg", author: "Ramesh Kumar", time: "05:24" },
              { title: "Understanding Satellite Data in Farming", img: "/images/satellite-agri.jpg", author: "Kisan Alert Team", time: "03:15" }
            ].map((vlog, i) => (
              <div key={i} className="group cursor-pointer bg-black/40 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10">
                <div className="relative h-72 bg-gray-900 overflow-hidden">
                  <img src={vlog.img} alt="Vlog" className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-white/30"><Play className="w-8 h-8 text-white ml-1" /></div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">{vlog.title}</h3>
                  <div className="flex items-center justify-between mt-4 border-t border-white/10 pt-4 text-sm font-semibold text-gray-400">
                    <span className="flex items-center"><User className="w-4 h-4 mr-2"/> {vlog.author}</span>
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-2"/> {vlog.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 7. ENCYCLOPEDIA ================= */}
        <section id="encyclopedia" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
          <div className="text-center mb-16">
            <BookOpen className="w-16 h-16 text-white mx-auto mb-6 drop-shadow-xl" />
            <h2 className="text-5xl font-black text-white drop-shadow-lg">Plant Encyclopedia</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Holy Basil (Tulsi)', img: '/images/tulsi.jpg', uses: 'Medicinal, immune booster.' },
              { name: 'Golden Wheat', img: '/images/wheat.jpg', uses: 'Edible staple crop.' },
              { name: 'Tomato', img: '/images/healthy-harvest.jpg', uses: 'Edible, high in Vitamin C.' }
            ].map((plant, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-2xl p-6 rounded-[2rem] shadow-2xl border border-white/20 hover:-translate-y-2 transition-transform overflow-hidden group">
                <div className="h-48 rounded-xl overflow-hidden mb-6 relative">
                  <img src={plant.img} alt={plant.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plant.name}</h3>
                <p className="text-sm text-gray-300 font-medium"><strong>Uses:</strong> {plant.uses}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 8. CONTACT SECTION ================= */}
        <section id="contact" className="py-24 bg-black/60 backdrop-blur-3xl border border-white/10 text-white px-4 sm:px-6 lg:px-8 rounded-[3rem] mx-4 sm:mx-8 scroll-mt-20 shadow-2xl">
          <div className="max-w-4xl mx-auto text-center">
            <MessageSquare className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h2 className="text-4xl font-bold mb-6">Need Expert Help?</h2>
            <p className="text-lg text-gray-300 mb-10">Connect directly with Rythu Seva Kendras or speak to an agronomist.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none text-white placeholder-gray-400" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none text-white placeholder-gray-400" />
              <textarea placeholder="How can we help?" className="w-full md:col-span-2 px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none text-white h-32 resize-none placeholder-gray-400"></textarea>
              <button className="md:col-span-2 w-full bg-green-600 font-bold py-4 rounded-2xl hover:bg-green-500 transition-colors shadow-lg shadow-green-900/50">Submit Request</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;