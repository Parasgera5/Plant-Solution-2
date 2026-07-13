// frontend/src/components/AuthModal.jsx
import { useState } from 'react';
import { X, Phone, Lock, User as UserIcon, MapPin, CheckCircle2, Loader2, Shield } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({ phone: '', password: '', name: '', role: 'farmer', lat: null, lng: null });
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState(null);
  
  const { login, register, isLoading, error } = useAuthStore();

  if (!isOpen) return null;

  const handleGetLocation = () => {
    setIsLocating(true);
    setLocationError(null);
    
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLocating(false);
        },
        (error) => {
          setIsLocating(false);
          setLocationError("Please allow location access in your browser.");
        }
      );
    } else {
      setIsLocating(false);
      setLocationError("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let success = false;

    if (isLoginView) {
      success = await login(formData.phone, formData.password);
    } else {
      success = await register({
        name: formData.name,
        phone: formData.phone,
        password: formData.password,
        role: formData.role, // Pass the selected role to the backend
        location: {
          coordinates: { lat: formData.lat, lng: formData.lng }
        }
      });
    }

    if (success) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 z-10">
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isLoginView ? 'Welcome Back' : 'Join Kisan Alert'}
          </h2>
          <p className="text-gray-500 mb-6">
            {isLoginView ? 'Log in to access your crop logs and local advisories.' : 'Create an account to start scanning crops.'}
          </p>

          {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-4 text-sm font-medium border border-red-100">{error}</div>}
          {locationError && <div className="bg-amber-50 text-amber-600 p-3 rounded-xl mb-4 text-sm font-medium border border-amber-100">{locationError}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginView && (
              <>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="text" placeholder="Full Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                </div>

                {/* ROLE SELECTION DROPDOWN */}
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select 
                    value={formData.role} 
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })} 
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none appearance-none"
                  >
                    <option value="farmer">Farmer (Standard Access)</option>
                    <option value="expert">Rythu Seva Expert</option>
                    <option value="admin">System Admin</option>
                  </select>
                </div>
                
                {/* Geolocation Button */}
                <div className="flex flex-col space-y-2">
                  <button 
                    type="button" onClick={handleGetLocation} 
                    className={`flex items-center justify-center space-x-2 py-3 rounded-xl border-2 transition-all ${formData.lat ? 'bg-green-50 border-green-500 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'}`}
                  >
                    {isLocating ? <Loader2 className="w-5 h-5 animate-spin" /> : formData.lat ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <MapPin className="w-5 h-5" />}
                    <span className="font-semibold">
                      {isLocating ? 'Acquiring GPS...' : formData.lat ? 'Precise Location Captured' : 'Get Precise Location (GPS)'}
                    </span>
                  </button>
                </div>
              </>
            )}

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="tel" placeholder="Phone Number" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="password" placeholder="Password" required minLength={6} value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-green-600 text-white font-semibold py-3 rounded-xl hover:bg-green-700 transition-colors disabled:bg-green-400 flex justify-center">
              {isLoading ? 'Processing...' : (isLoginView ? 'Log In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => setIsLoginView(!isLoginView)} className="text-green-700 font-medium hover:underline">
              {isLoginView ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;