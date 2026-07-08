// frontend/src/pages/Services.jsx
import { CloudRain, ScanLine, Sprout, Mic } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Smart Crop Recommendation",
      description: "Data-driven guidance leveraging satellite imagery and local soil health data to suggest the most profitable and resilient crop choices.",
      icon: <Sprout className="w-8 h-8 text-green-600" />,
      color: "bg-green-100"
    },
    {
      title: "Real-Time Weather Advisories",
      description: "Localized dry-spell alerts and ground sensor data integrations providing precise irrigation and fertilization guidance.",
      icon: <CloudRain className="w-8 h-8 text-blue-600" />,
      color: "bg-blue-100"
    },
    {
      title: "AI Crop Health Logging",
      description: "Upload a photo or voice note. Our Gemini-powered AI instantly diagnoses diseases and connects you directly to Rythu Seva Kendras for expert follow-up.",
      icon: <ScanLine className="w-8 h-8 text-amber-600" />,
      color: "bg-amber-100"
    },
    {
      title: "Indic Language Voice & SMS",
      description: "An accessible platform designed for small and marginal farmers, delivering critical intelligence via voice and SMS in local languages.",
      icon: <Mic className="w-8 h-8 text-purple-600" />,
      color: "bg-purple-100"
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Agricultural Intelligence
          </h1>
          <p className="text-xl text-gray-600">
            We are solving the challenge of unpredictable monsoons and lack of data-driven guidance to prevent financial loss and wasted resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;