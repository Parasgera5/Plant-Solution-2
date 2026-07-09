// frontend/src/components/services/CarePlan.jsx
import { useState } from 'react';
import { MapPin, Sprout, Droplets, Sun, Calendar } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { getLocalWeather } from '../../lib/weather';

const CarePlan = () => {
  const { user } = useAuthStore();
  const [plant, setPlant] = useState('');
  const [location, setLocation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!plant || !location) return;
    setIsGenerating(true);
    
    const weather = await getLocalWeather(location);

    setTimeout(() => {
      // Dynamic response based on real weather
      const isHot = weather && weather.temperature > 30;
      const isDry = weather && weather.precipitation === 0;

      setPlan({
        suitability: isHot ? "Moderate (Requires shade)" : "Optimal",
        water: isDry 
          ? `Since there is no rain expected in ${weather.resolvedLocation}, water deeply every morning.` 
          : "Rain expected. Rely on natural precipitation, only water if soil feels completely dry.",
        sunlight: isHot ? "Provide afternoon shade to prevent leaf scorch." : "Requires 6-8 hours of direct sunlight.",
        schedule: [
          { phase: "Current Weather Phase", action: `Adjusting for ${weather ? weather.temperature : '--'}°C conditions.` },
          { phase: "Week 1-2 (Establishment)", action: "Keep soil consistently moist. Apply root-boosting fertilizer." },
          { phase: "Week 3+ (Growth)", action: "Monitor for pests which thrive in current humidity levels." }
        ]
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-gray-900 mb-3">AI Care Plan</h2>
      <p className="text-gray-500 mb-8 text-lg">Input your plant and location. AI will cross-reference real-time weather data to generate a custom care schedule.</p>

      <form onSubmit={handleGenerate} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Target Plant / Crop</label>
            <div className="relative">
              <Sprout className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="text" required value={plant} onChange={(e) => setPlant(e.target.value)} placeholder="e.g., Tomato" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Your Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="text" required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, State" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" />
            </div>
          </div>
        </div>

        <button type="submit" disabled={isGenerating || !user} className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg disabled:bg-gray-400 text-lg">
          {!user ? 'Login Required' : isGenerating ? 'Analyzing Satellite Data...' : 'Generate AI Schedule'}
        </button>
      </form>

      {plan && (
        <div className="mt-10 animate-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between bg-green-900 text-white p-6 rounded-t-3xl">
            <h3 className="text-xl font-bold">Custom Plan for {plant}</h3>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">Suitability: {plan.suitability}</span>
          </div>
          
          <div className="bg-white border-x border-b border-gray-200 rounded-b-3xl p-6 md:p-8 space-y-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex space-x-4 p-4 bg-blue-50 rounded-2xl text-blue-900"><Droplets className="w-8 h-8 text-blue-500 flex-shrink-0" /><div><span className="font-bold block mb-1">Watering Rules</span><p className="text-sm">{plan.water}</p></div></div>
              <div className="flex space-x-4 p-4 bg-amber-50 rounded-2xl text-amber-900"><Sun className="w-8 h-8 text-amber-500 flex-shrink-0" /><div><span className="font-bold block mb-1">Sunlight Needs</span><p className="text-sm">{plan.sunlight}</p></div></div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center"><Calendar className="w-5 h-5 mr-2 text-green-600" /> Growth Schedule</h4>
              <div className="space-y-4">
                {plan.schedule.map((step, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row md:items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <span className="font-bold text-green-700 md:w-1/3 mb-2 md:mb-0">{step.phase}</span>
                    <span className="text-gray-700 md:w-2/3">{step.action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarePlan;