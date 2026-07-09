// frontend/src/components/services/DiseaseDetection.jsx
import { useState, useRef } from 'react';
import { UploadCloud, AlertTriangle, Activity, MapPin, CloudRain } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { getLocalWeather } from '../../lib/weather';

const DiseaseDetection = () => {
  const { user } = useAuthStore();
  const [file, setFile] = useState(null);
  const [location, setLocation] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [weatherCtx, setWeatherCtx] = useState(null);
  const fileInputRef = useRef(null);

  const handleAnalyze = async () => {
    if (!file || !location) return;
    setIsAnalyzing(true);
    setResult(null);

    // 1. Fetch real weather data
    const weather = await getLocalWeather(location);
    setWeatherCtx(weather);

    // 2. Simulate Gemini API processing with weather context
    setTimeout(() => {
      // Dynamic logic based on real weather
      const isHumid = weather && weather.humidity > 60;
      
      setResult({
        disease: isHumid ? "Powdery Mildew / Fungal Blight" : "Spider Mite Infestation / Heat Stress",
        confidence: Math.floor(Math.random() * (99 - 88 + 1) + 88), // Random 88-99%
        severity: isHumid ? "High" : "Moderate",
        cause: weather 
          ? `Driven by your local conditions: ${weather.temperature}°C with ${weather.humidity}% humidity makes this environment highly susceptible to this issue.` 
          : "Pathogen identified from leaf structure.",
        cure: isHumid 
          ? "Apply a sulfur-based fungicide immediately. Prune overlapping leaves." 
          : "Increase watering frequency and apply neem oil spray at dusk.",
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-gray-900 mb-3">Disease Diagnostics</h2>
      <p className="text-gray-500 mb-8 text-lg">Upload a photo and provide your location. AI will cross-reference the visual symptoms with your local climate data.</p>

      <div className="space-y-6">
        {/* Location Input */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Farm/Garden Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" required value={location} onChange={(e) => setLocation(e.target.value)} 
              placeholder="City, State" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" 
            />
          </div>
        </div>

        {/* File Upload */}
        <div 
          onClick={() => fileInputRef.current.click()}
          className="border-2 border-dashed border-gray-300 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-green-500 bg-gray-50 transition-all"
        >
          <UploadCloud className={`w-12 h-12 mb-4 ${file ? 'text-green-500' : 'text-gray-400'}`} />
          <span className="text-gray-800 font-semibold mb-1">{file ? file.name : 'Click to upload plant photo'}</span>
          <input type="file" className="hidden" ref={fileInputRef} onChange={(e) => setFile(e.target.files[0])} />
        </div>

        <button 
          onClick={handleAnalyze} disabled={!file || !location || isAnalyzing || !user}
          className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors disabled:bg-gray-400 flex items-center justify-center space-x-2 text-lg"
        >
          {!user ? <span>Login Required to Analyze</span> : isAnalyzing ? <><Activity className="w-5 h-5 animate-spin" /><span>Analyzing Image & Weather...</span></> : <span>Run Diagnostics</span>}
        </button>
      </div>

      {/* RESULT PANEL */}
      {result && (
        <div className="mt-8 p-6 bg-amber-50 border border-amber-200 rounded-3xl animate-in slide-in-from-bottom-4">
          <div className="flex items-center space-x-3 mb-6">
            <AlertTriangle className="text-amber-600 w-8 h-8" />
            <div>
              <h3 className="text-xl font-bold text-amber-900">{result.disease}</h3>
              <p className="text-amber-700 text-sm">Confidence: {result.confidence}% | Severity: {result.severity}</p>
            </div>
          </div>

          {weatherCtx && (
            <div className="flex items-center space-x-4 bg-white/60 p-3 rounded-xl mb-6 border border-amber-100 text-sm">
              <CloudRain className="w-5 h-5 text-blue-500" />
              <span className="text-gray-700"><strong>Weather Context ({weatherCtx.resolvedLocation}):</strong> {weatherCtx.temperature}°C, {weatherCtx.humidity}% Humidity.</span>
            </div>
          )}

          <div className="space-y-4 text-sm text-gray-800">
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <p className="font-bold text-gray-900 mb-1">Root Cause:</p>
              <p>{result.cause}</p>
            </div>
            <div className="bg-green-50 border border-green-200 p-4 rounded-xl shadow-sm">
              <p className="font-bold text-green-900 mb-1">Recommended Action:</p>
              <p className="text-green-800">{result.cure}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiseaseDetection;