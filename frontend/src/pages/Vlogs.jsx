// frontend/src/pages/Vlogs.jsx
import { Play } from 'lucide-react';

const Vlogs = () => (
  <div className="py-16 px-4 max-w-6xl mx-auto min-h-screen">
    <h1 className="text-4xl font-bold mb-12">Farmer Success Stories</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((v) => (
        <div key={v} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="h-48 bg-gray-200 flex items-center justify-center relative">
            <Play className="text-white w-12 h-12 opacity-80" />
          </div>
          <div className="p-4">
            <h3 className="font-bold text-lg">Modern Farming Techniques {v}</h3>
            <p className="text-gray-500 text-sm">Expert guide for better yield.</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);
export default Vlogs;