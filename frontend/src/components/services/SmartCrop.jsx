// frontend/src/components/services/SmartCrop.jsx
import { useState } from 'react';
import { MapPin, Sprout, Activity } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { getLocalWeather } from '../../lib/weather';
import api from '../../lib/axios';

const SmartCrop = () => {
  const { user } = useAuthStore();
  const [location, setLocation] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState(null);

  const handleRecommend = async (e) => {
    e.preventDefault();
    if (!location) return;
    setIsFetching(true);
    setRecommendation(null);
    setError(null);

    try {
      const weather = await getLocalWeather(location);
      const weatherString = weather 
        ? `${weather.resolvedLocation}. Soil Temp: ${weather.soilTemp}°C, Precipitation: ${weather.precipitation}mm` 
        : 'Data unavailable';

      const response = await api.post('/ai/smart-crop', {
        weatherContext: weatherString
      });

      setRecommendation(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate recommendation.");
    } finally {
      setIsFetching(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-gray-900 mb-3">Smart Crop Engine</h2>
      <p className="text-gray-500 mb-6 text-lg">Enter your location to fetch satellite soil data and get AI-driven crop recommendations to maximize yield.</p>

      {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-medium border border-red-100">{error}</div>}

      <form onSubmit={handleRecommend} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Farm Location (City/District)</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" value={location} onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Udaipur, Rajasthan" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" 
            />
          </div>
        </div>

        <button type="submit" disabled={!location || isFetching || !user} className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors disabled:bg-gray-400 flex items-center justify-center space-x-2 text-lg">
          {!user ? <span>Login Required</span> : isFetching ? <><Activity className="w-5 h-5 animate-spin" /><span>Analyzing Satellite Data...</span></> : <span>Generate Recommendation</span>}
        </button>
      </form>

      {recommendation && (
        <div className="mt-10 p-6 bg-green-50 border border-green-200 rounded-3xl animate-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-green-200">
            <div>
              <p className="text-sm text-green-700 font-semibold uppercase tracking-wider">Top Recommendation</p>
              <h3 className="text-2xl font-bold text-green-900">{recommendation.crop}</h3>
            </div>
            <Sprout className="w-10 h-10 text-green-600" />
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-xl border border-green-100 shadow-sm">
              <p className="text-xs text-gray-500 mb-1">Soil Moisture Check</p>
              <p className="font-bold text-gray-900">{recommendation.soilMoisture}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-green-100 shadow-sm">
              <p className="text-xs text-gray-500 mb-1">Temperature Profile</p>
              <p className="font-bold text-gray-900">{recommendation.temp}</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-green-100">
            <p className="text-sm font-bold text-gray-900 mb-2">Agronomist Rationale</p>
            <p className="text-gray-700 leading-relaxed">{recommendation.reason}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartCrop;