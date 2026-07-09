// frontend/src/pages/Home.jsx
import { useState } from 'react';
import { 
  UploadCloud, Target, Lightbulb, MapPin, Search, Activity, 
  ShieldCheck, ArrowRight, CloudRain, Sprout, Stethoscope, Droplets, BookOpen, MessageSquare 
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

// Dummy Data for Encyclopedia
const plantEncyclopedia = [
  { name: 'Tomato', type: 'Vegetable', uses: 'Edible, high in Vitamin C.', care: 'Full sun, regular watering.' },
  { name: 'Holy Basil (Tulsi)', type: 'Herb', uses: 'Medicinal, immune booster.', care: 'Moderate watering, warm climate.' },
  { name: 'Aloe Vera', type: 'Succulent', uses: 'Medicinal, skin care.', care: 'Low water, bright indirect light.' },
  { name: 'Wheat', type: 'Cereal Grain', uses: 'Edible staple crop.', care: 'Requires cool weather for early growth.' },
  { name: 'Cotton', type: 'Cash Crop', uses: 'Textiles, seed oil.', care: 'Requires long frost-free periods.' },
  { name: 'Marigold', type: 'Flower', uses: 'Decorative, pest deterrent.', care: 'Full sun, moderate water.' },
];

const Home = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('disease'); // 'disease', 'identify', 'care'
  
  return (
    <div className="w-full">
      
      {/* ================= 1. HERO SECTION ================= */}
      <section id="home" className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>Empowering Farmers, Nurseries & Communities with AI</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6 max-w-4xl">
          Smarter Growing. <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">
            Better Yields.
          </span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          From voice-based weather advisories for marginal farmers to instant botanical identification for home gardeners.
        </p>
        <button onClick={() => document.getElementById('ai-workspace').scrollIntoView({ behavior: 'smooth' })} className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 shadow-lg transition-all flex items-center space-x-2">
          <span>Enter AI Workspace</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </section>

      {/* ================= 2. ABOUT (HACKATHON CONTEXT) ================= */}
      <section id="about" className="bg-green-900 text-white py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <div>
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-red-300" />
            </div>
            <h2 className="text-3xl font-bold mb-4">The Problem</h2>
            <p className="text-green-100 leading-relaxed text-lg">
              Growers often face crop failure from unpredictable monsoons and a lack of data-driven guidance. Choices are based on habit rather than real-time soil health, groundwater depth, or rainfall data, leading to severe financial loss.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
              <Lightbulb className="w-6 h-6 text-blue-300" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-green-100 leading-relaxed text-lg">
              To build an inclusive, multi-lingual agricultural intelligence platform. We deliver smart recommendations, real-time alerts via Voice and SMS, and seamless AI diagnostic connections directly to expert centers.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 3. THE 6 CORE SERVICES ================= */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Platform Services</h2>
          <p className="mt-4 text-xl text-gray-600">A unified ecosystem for agriculture and horticulture.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Hackathon Core 1 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
            <Sprout className="w-10 h-10 text-green-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Smart Crop Engine</h3>
            <p className="text-gray-600">Leverages Open-Meteo satellite and soil moisture data to recommend the most resilient and profitable crops for your exact coordinates.</p>
          </div>

          {/* Hackathon Core 2 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
            <CloudRain className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Voice & SMS Alerts</h3>
            <p className="text-gray-600">Real-time advisory and dry-spell alerts delivered in Indic languages via Twilio and Vapi voice infrastructure for irrigation guidance.</p>
          </div>

          {/* Hackathon Core 3 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
            <Stethoscope className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Rythu Seva Integration</h3>
            <p className="text-gray-600">Log crop health via photo or voice for AI diagnosis. Severe cases are automatically escalated to Rythu Seva Kendras for expert follow-up.</p>
          </div>

          {/* Extension 1 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
            <Search className="w-10 h-10 text-amber-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Plant Identification</h3>
            <p className="text-gray-600">Snap a photo to instantly learn a plant's name, edible status, and medicinal advantages. Perfect for nurseries and foragers.</p>
          </div>

          {/* Extension 2 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
            <Activity className="w-10 h-10 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Disease Detection</h3>
            <p className="text-gray-600">Understand the root cause of infections, measure severity, and get immediate, actionable measures to cure and prevent future spread.</p>
          </div>

          {/* Extension 3 */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
            <Droplets className="w-10 h-10 text-teal-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Localized Care Plans</h3>
            <p className="text-gray-600">Input your plant and location to generate a hyper-local care schedule, validating if your environment is suitable for the species.</p>
          </div>

        </div>
      </section>

      {/* ================= 4. THE AI WORKSPACE ================= */}
      <section id="ai-workspace" className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          
          <div className="flex border-b border-gray-100 bg-slate-50 overflow-x-auto">
            <button onClick={() => setActiveTab('disease')} className={`flex-1 py-4 px-6 font-semibold whitespace-nowrap ${activeTab === 'disease' ? 'text-green-700 border-b-2 border-green-600 bg-white' : 'text-gray-500 hover:bg-gray-100'}`}>Disease Diagnostics</button>
            <button onClick={() => setActiveTab('identify')} className={`flex-1 py-4 px-6 font-semibold whitespace-nowrap ${activeTab === 'identify' ? 'text-green-700 border-b-2 border-green-600 bg-white' : 'text-gray-500 hover:bg-gray-100'}`}>Plant Identifier</button>
            <button onClick={() => setActiveTab('care')} className={`flex-1 py-4 px-6 font-semibold whitespace-nowrap ${activeTab === 'care' ? 'text-green-700 border-b-2 border-green-600 bg-white' : 'text-gray-500 hover:bg-gray-100'}`}>Care Plan Generator</button>
          </div>

          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {activeTab === 'disease' && "Diagnose Health & Log to Rythu Seva"}
              {activeTab === 'identify' && "Discover Botanical Details"}
              {activeTab === 'care' && "Generate Local Care Plan"}
            </h2>
            <p className="text-gray-500 mb-8">Powered by Gemini Multimodal AI.</p>

            <form className="space-y-6">
              {activeTab === 'care' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Target Plant / Crop</label>
                    <input type="text" placeholder="e.g., Tomato, Rose, Wheat" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input type="text" placeholder="City, State" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                    </div>
                  </div>
                </>
              ) : (
                <div className="border-2 border-dashed border-gray-300 bg-gray-50 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-green-400 hover:bg-gray-100 transition-all">
                  <UploadCloud className="w-12 h-12 mb-4 text-gray-400" />
                  <span className="text-gray-700 font-medium mb-1">Click to upload or drag and drop</span>
                  <span className="text-gray-500 text-sm">Upload a clear photo of the leaf or plant</span>
                </div>
              )}

              <button type="button" className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2">
                <span>{user ? "Run AI Analysis" : "Login Required to Analyze"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= 5. ENCYCLOPEDIA ================= */}
      <section id="encyclopedia" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50 rounded-3xl mb-24">
        <div className="text-center mb-16">
          <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-900">Plant Encyclopedia</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">Explore our growing database of plants, their uses, and care requirements.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plantEncyclopedia.map((plant, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-green-900 mb-1">{plant.name}</h3>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full mb-4">{plant.type}</span>
              <p className="text-sm text-gray-600 mb-2"><strong>Uses:</strong> {plant.uses}</p>
              <p className="text-sm text-gray-600"><strong>Care:</strong> {plant.care}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 6. CONTACT / SUPPORT ================= */}
      <section id="contact" className="py-24 bg-gray-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <MessageSquare className="w-12 h-12 text-green-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-6">Need Expert Help?</h2>
          <p className="text-lg text-gray-400 mb-10">Connect directly with Rythu Seva Kendras or speak to an agronomist regarding your AI diagnosis.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-white" />
            <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-white" />
            <textarea placeholder="How can we help?" className="w-full md:col-span-2 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-white h-32 resize-none"></textarea>
            <button className="md:col-span-2 w-full bg-green-600 font-semibold py-4 rounded-xl hover:bg-green-700 transition-colors">Send Request</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;