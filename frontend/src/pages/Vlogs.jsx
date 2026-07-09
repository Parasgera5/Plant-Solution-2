// frontend/src/pages/Vlogs.jsx
import { Play, Clock, User, ArrowRight } from 'lucide-react';

const Vlogs = () => {
  // Rich mock data to populate the page
  const videos = [
    {
      id: 1,
      title: "How I saved my Wheat crop using AI Diagnostics",
      author: "Ramesh Kumar",
      duration: "05:24",
      category: "Success Story",
      image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "Understanding Dry-Spell Alerts in Telugu",
      author: "Kisan Alert Team",
      duration: "03:15",
      category: "Tutorial",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "Proper Fertilization based on Soil Health",
      author: "Dr. Sharma (Agronomist)",
      duration: "08:42",
      category: "Expert Advice",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 4,
      title: "Setting up your SMS preferences",
      author: "Kisan Alert Team",
      duration: "02:10",
      category: "Tutorial",
      image: "https://images.unsplash.com/photo-1592982537447-6f29631bf36a?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <div className="pb-24 pt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Farmer Vlogs & Insights</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Watch real success stories, expert agricultural tutorials, and guides on how to maximize your yield using Kisan Alert.
          </p>
        </div>
        
        {/* Mock Categories */}
        <div className="mt-6 md:mt-0 flex space-x-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'Tutorials', 'Success Stories', 'Expert Advice'].map((cat, idx) => (
            <button key={idx} className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${idx === 0 ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {videos.map((video) => (
          <div key={video.id} className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            {/* Thumbnail */}
            <div className="relative h-64 overflow-hidden bg-gray-200">
              <img 
                src={video.image} 
                alt={video.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Play className="w-6 h-6 text-green-600 ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded-lg text-sm font-medium flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{video.duration}</span>
              </div>
              <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide">
                {video.category}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2">
                {video.title}
              </h3>
              <div className="flex items-center justify-between mt-4 border-t border-gray-100 pt-4">
                <div className="flex items-center space-x-2 text-gray-500 text-sm">
                  <User className="w-4 h-4" />
                  <span>{video.author}</span>
                </div>
                <span className="text-green-600 font-medium text-sm flex items-center hover:underline">
                  Watch Now <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vlogs;