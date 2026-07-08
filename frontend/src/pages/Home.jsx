// frontend/src/pages/Home.jsx
import { useState, useRef } from 'react';
import { UploadCloud, Leaf, AlertTriangle, ShieldCheck, ArrowRight, CheckCircle2, Activity } from 'lucide-react';
import api from '../lib/axios';
import useAuthStore from '../store/useAuthStore';

const Home = () => {
  const { user } = useAuthStore();
  const [selectedFile, setSelectedFile] = useState(null);
  const [cropType, setCropType] = useState('wheat');
  const [isHovering, setIsHovering] = useState(false);
  const fileInputRef = useRef(null);

  // API Interaction State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [error, setError] = useState(null);

  const handleDragOver = (e) => { e.preventDefault(); setIsHovering(true); };
  const handleDragLeave = () => setIsHovering(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleRunDiagnosis = async () => {
    if (!user) {
      setError("Please log in to use the AI Crop Doctor.");
      return;
    }
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setError(null);
    setDiagnosisResult(null);

    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('cropType', cropType);

    try {
      const response = await api.post('/crops/diagnose', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setDiagnosisResult(response.data.data.aiDiagnosis);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to analyze the image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="pb-12 w-full">
      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mb-20">
        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          <ShieldCheck className="w-4 h-4" />
          <span>Empowering Indian Farmers with AI</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6 max-w-4xl">
          Smarter Farming. <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">
            Better Yields.
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Get real-time crop disease diagnosis, local weather advisories, and expert guidance directly from Rythu Seva Kendras.
        </p>
        
        <button 
          onClick={() => document.getElementById('ai-scanner').scrollIntoView({ behavior: 'smooth' })}
          className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 shadow-lg shadow-green-200 transition-all flex items-center space-x-2"
        >
          <span>Scan Your Crop Now</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </section>

      {/* ================= AI DIAGNOSIS SCANNER ================= */}
      <section id="ai-scanner" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Crop Doctor</h2>
            <p className="text-gray-500 mb-8">Upload a clear photo of your plant's leaves for an instant Gemini AI analysis.</p>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center space-x-2 border border-red-100">
                <AlertTriangle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Crop Type</label>
                <div className="relative">
                  <Leaf className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select 
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="wheat">Wheat</option>
                    <option value="rice">Rice / Paddy</option>
                    <option value="cotton">Cotton</option>
                    <option value="tomato">Tomato</option>
                  </select>
                </div>
              </div>

              <div 
                className={`mt-4 border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  isHovering ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-gray-50 hover:border-green-400 hover:bg-gray-100'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
              >
                <UploadCloud className={`w-12 h-12 mb-4 ${selectedFile ? 'text-green-500' : 'text-gray-400'}`} />
                {selectedFile ? (
                  <div className="text-green-700 font-medium">{selectedFile.name} ready.</div>
                ) : (
                  <>
                    <span className="text-gray-700 font-medium mb-1">Click to upload or drag and drop</span>
                    <span className="text-gray-500 text-sm">SVG, PNG, JPG (max. 5MB)</span>
                  </>
                )}
                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                />
              </div>

              <button 
                type="button" 
                onClick={handleRunDiagnosis}
                disabled={!selectedFile || isAnalyzing}
                className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-gray-800 transition-colors disabled:bg-gray-400 flex items-center justify-center space-x-2"
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="w-5 h-5 animate-spin" />
                    <span>Analyzing with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5" />
                    <span>{user ? "Run AI Diagnosis" : "Login Required to Analyze"}</span>
                  </>
                )}
              </button>
            </form>

            {/* ================= RESULTS PANEL ================= */}
            {diagnosisResult && (
              <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center space-x-2">
                  <CheckCircle2 className="text-green-600" />
                  <span>Analysis Complete</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium">Detected Disease</p>
                    <p className="text-lg font-bold text-gray-900">{diagnosisResult.diseaseName}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium">AI Confidence</p>
                    <p className="text-lg font-bold text-gray-900">
                      {Math.round(diagnosisResult.confidenceScore * 100)}%
                    </p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                  <p className="text-sm text-gray-500 font-medium mb-1">Recommended Action</p>
                  <p className="text-gray-800 leading-relaxed">{diagnosisResult.treatmentRecommendation}</p>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;