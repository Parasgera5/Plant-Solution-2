// frontend/src/pages/Workspace.jsx
import { useState } from 'react';
import { Sprout, Activity, Droplets, Search, CloudRain, Stethoscope } from 'lucide-react';

// Import our modular services (We will build the missing ones below)
import SmartCrop from '../components/services/SmartCrop';
import DiseaseDetection from '../components/services/DiseaseDetection';
import CarePlan from '../components/services/CarePlan';
import PlantId from '../components/services/PlantId';
import Alerts from '../components/services/Alerts';

const Workspace = () => {
  const [activeService, setActiveService] = useState('identify');

  const menuItems = [
    { id: 'identify', name: 'Plant Identification', icon: <Search className="w-5 h-5" /> },
    { id: 'disease', name: 'Disease Diagnostics', icon: <Activity className="w-5 h-5" /> },
    { id: 'care-plan', name: 'AI Care Plan', icon: <Droplets className="w-5 h-5" /> },
    { id: 'smart-crop', name: 'Smart Crop Engine', icon: <Sprout className="w-5 h-5" /> },
    { id: 'alerts', name: 'Voice & SMS Alerts', icon: <CloudRain className="w-5 h-5" /> },
  ];

  return (
    <div className="flex min-h-[90vh] bg-slate-50">
      
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white border-r border-gray-200 hidden md:flex flex-col shadow-sm z-10">
        <div className="p-8">
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Agri-Intelligence</h2>
          <nav className="space-y-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveService(item.id)}
                className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
                  activeService === item.id 
                    ? 'bg-green-600 text-white shadow-lg shadow-green-200 transform scale-105' 
                    : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                {item.icon}
                <span className="font-semibold">{item.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Service Area */}
      <main className="flex-1 p-4 sm:p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-8 md:p-12 relative overflow-hidden">
          {/* Decorative background blob */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-green-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
          
          <div className="relative z-10">
            {activeService === 'identify' && <PlantId />}
            {activeService === 'disease' && <DiseaseDetection />}
            {activeService === 'care-plan' && <CarePlan />}
            {activeService === 'smart-crop' && <SmartCrop />}
            {activeService === 'alerts' && <Alerts />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Workspace;