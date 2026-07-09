// frontend/src/pages/About.jsx
import { Target, Lightbulb, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="bg-green-900 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Our Mission: Empowering <br className="hidden md:block" /> India's Farmers
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto leading-relaxed">
            Built for the <span className="font-semibold text-white">Code for Communities Hackathon</span>, Kisan Alert is bridging the gap between advanced AI and the grassroots agricultural sector.
          </p>
        </div>
      </section>

      {/* The Problem & Solution Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <p className="text-gray-600 leading-relaxed">
              Farmers often face crop failure from unpredictable monsoons and a lack of data-driven guidance. Crop choices are frequently based on habit rather than soil health or groundwater depth, leading to devastating financial loss and wasted natural resources.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
              <Lightbulb className="w-7 h-7 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h2>
            <p className="text-gray-600 leading-relaxed">
              We engineered a voice-and-SMS agricultural intelligence platform in Indic languages. By combining satellite data, local weather APIs, and Gemini AI for visual crop health diagnosis, we provide hyper-local, actionable advisories to small and marginal farmers.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Why Kisan Alert Matters</h2>
          <p className="mt-4 text-gray-500">The core pillars of our platform.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <ShieldCheck />, title: "Data Integrity", desc: "Using verified satellite and ground sensor data for absolute accuracy." },
            { icon: <Users />, title: "Inclusive Access", desc: "Designed for all text-literacy levels via voice processing and local dialects." },
            { icon: <Target />, title: "Scalable Impact", desc: "Built on a modular MERN stack, ready to deploy across thousands of Rythu Seva Kendras." },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link to="/" className="inline-flex items-center space-x-2 bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
            <span>Try the AI Crop Doctor</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;