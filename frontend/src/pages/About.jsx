// frontend/src/pages/About.jsx
import { ShieldCheck, Target, Users } from 'lucide-react';

const About = () => (
  <div className="py-16 px-4 max-w-5xl mx-auto min-h-screen">
    <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">Our Mission</h1>
    <p className="text-lg text-gray-600 mb-12 text-center leading-relaxed">
      Kisan Alert is built to bridge the gap between rural agricultural practices and modern data-driven intelligence. By leveraging Gemini AI and localized data, we empower small-scale farmers to make decisions based on soil health, rainfall, and market trends rather than habit.
    </p>
    
    <div className="grid md:grid-cols-3 gap-8">
      {[
        { title: "Inclusive", icon: <Users />, desc: "Designed for all, including those with limited digital literacy." },
        { title: "Localized", icon: <Target />, desc: "Focusing on regional Indic languages and hyper-local data." },
        { title: "Impactful", icon: <ShieldCheck />, desc: "Dedicated to reducing crop failure and increasing farmer margins." }
      ].map((item, i) => (
        <div key={i} className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="text-green-600 w-12 h-12 mx-auto mb-4">{item.icon}</div>
          <h3 className="font-bold text-xl mb-2">{item.title}</h3>
          <p className="text-gray-500">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);
export default About;