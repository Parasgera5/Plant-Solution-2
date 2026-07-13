// frontend/src/components/services/PlantId.jsx
import { useState, useRef } from 'react';
import { UploadCloud, Search, Leaf, ShieldCheck, MapPin, Globe } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { getLocalWeather } from '../../lib/weather';
import api from '../../lib/axios';

const PlantId = () => {
  const { user } = useAuthStore();
  const [file, setFile] = useState(null);
  const [location, setLocation] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleAnalyze = async () => {
    if (!file || !location) return;
    setIsAnalyzing(true);
    setResult(null);
    setError(null);
    
    try {
      const weather = await getLocalWeather(location);
      // Ensure this variable is defined here
      const weatherString = weather 
        ? `Temp: ${weather.temperature}°C, Humidity: ${weather.humidity}%` 
        : 'Weather unavailable';

      const formData = new FormData();
      formData.append('image', file);
      // Ensure the key 'weatherContext' matches the backend exactly
      formData.append('weatherContext', weatherString); 

      const response = await api.post('/ai/identify', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setResult(response.data.data);
    } catch (err) {
      setError("Failed to identify plant. Please check your connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-gray-900 mb-3">Botanical Identifier</h2>
      <p className="text-gray-500 mb-6 text-lg">Upload a photo and your location. We will identify the plant and check its climate compatibility.</p>

      {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 font-medium border border-red-100">{error}</div>}

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Your Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" required value={location} onChange={(e) => setLocation(e.target.value)} 
              placeholder="City, State" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" 
            />
          </div>
        </div>

        <div onClick={() => fileInputRef.current.click()} className="border-2 border-dashed border-gray-300 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-green-500 bg-gray-50 transition-all">
          <UploadCloud className={`w-12 h-12 mb-4 ${file ? 'text-green-500' : 'text-gray-400'}`} />
          <span className="text-gray-800 font-semibold mb-1">{file ? file.name : 'Click to upload plant photo'}</span>
          <input type="file" className="hidden" ref={fileInputRef} onChange={(e) => setFile(e.target.files[0])} />
        </div>

        <button onClick={handleAnalyze} disabled={!file || !location || isAnalyzing || !user} className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors disabled:bg-gray-400 flex items-center justify-center space-x-2 text-lg">
          {!user ? <span>Login Required</span> : isAnalyzing ? <><Search className="w-5 h-5 animate-spin" /><span>Scanning...</span></> : <span>Identify Plant</span>}
        </button>
      </div>

      {result && (
        <div className="mt-10 animate-in slide-in-from-bottom-4">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center"><Leaf className="w-8 h-8" /></div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{result.name}</h3>
              <p className="text-gray-500 italic">{result.scientific}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-5 rounded-2xl border ${result.edible ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
              <div className="flex items-center space-x-2 mb-2"><ShieldCheck className="w-5 h-5" /><span className="font-bold">Edibility</span></div>
              <p>{result.edible ? 'Safe for consumption.' : 'Toxic. Do not ingest.'}</p>
            </div>
            <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-800">
              <div className="flex items-center space-x-2 mb-2"><Globe className="w-5 h-5" /><span className="font-bold">Climate Match</span></div>
              <p className="text-sm">{result.habitatCheck}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantId;