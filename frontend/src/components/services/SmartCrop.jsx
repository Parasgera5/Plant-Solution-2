// frontend/src/components/services/SmartCrop.jsx
import { useState } from 'react';
import { MapPin, Sprout, Activity } from 'lucide-react';

const SmartCrop = () => {
  const [location, setLocation] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const handleRecommend = (e) => {
    e.preventDefault();
    if (!location) return;
    setIsFetching(true);
    setRecommendation(null);

    // SIMULATING OPEN-METEO & AI ENGINE
    setTimeout(() => {
      setRecommendation({
        crop: "Drought-Resistant Millet",
        soilMoisture: "Low (12%)",
        temp: "32°C",
        reason: "Based on satellite data, your region is experiencing lower than average soil moisture. Millet requires 30% less water than wheat and thrives in current soil temperatures."
      });
      setIsFetching(false);
    }, 2000);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Smart Crop Engine</h2>
      <p className="text-gray-500 mb-8">Enter your location to fetch satellite soil data and get AI-driven crop recommendations to maximize yield.</p>

      <form onSubmit={handleRecommend} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Farm Location (City/District)</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" value={location} onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Udaipur, Rajasthan" 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" 
            />
          </div>
        </div>

        <button 
          type="submit" disabled={!location || isFetching}
          className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors disabled:bg-gray-400 flex items-center justify-center space-x-2"
        >
          {isFetching ? <><Activity className="w-5 h-5 animate-spin" /><span>Analyzing Satellite Data...</span></> : <span>Generate Recommendation</span>}
        </button>
      </form>

      {/* RESULT PANEL */}
      {recommendation && (
        <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-2xl animate-in fade-in duration-500">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-green-200">
            <div>
              <p className="text-sm text-green-700 font-semibold uppercase tracking-wider">Top Recommendation</p>
              <h3 className="text-2xl font-bold text-green-900">{recommendation.crop}</h3>
            </div>
            <Sprout className="w-10 h-10 text-green-600" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-3 rounded-lg border border-green-100">
              <p className="text-xs text-gray-500">Current Soil Moisture</p>
              <p className="font-bold text-gray-900">{recommendation.soilMoisture}</p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-green-100">
              <p className="text-xs text-gray-500">Average Temp</p>
              <p className="font-bold text-gray-900">{recommendation.temp}</p>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
            <p className="text-sm font-semibold text-gray-900 mb-1">Why this crop?</p>
            <p className="text-sm text-gray-700 leading-relaxed">{recommendation.reason}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartCrop;