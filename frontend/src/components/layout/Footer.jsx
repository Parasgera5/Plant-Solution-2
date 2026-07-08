// frontend/src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { Sprout, Globe, MessageCircle, Users, Mail } from 'lucide-react'; // Updated imports

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Sprout className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold tracking-tight">Kisan Alert</span>
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
              A voice-and-SMS agricultural intelligence platform in Indic languages for small and marginal farmers. Built for the Code for Communities Hackathon.
            </p>
            {/* Replaced brand icons with generic Lucide alternatives */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Platform</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-green-400 transition-colors">Features & Services</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-green-400 transition-colors">Our Mission</Link></li>
              <li><Link to="/vlogs" className="text-gray-400 hover:text-green-400 transition-colors">Farmer Vlogs</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-green-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Reach Out</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 text-green-400" />
                <span>support@kisanalert.in</span>
              </li>
              <li className="text-gray-400">
                <p>Rythu Seva Kendra Hub</p>
                <p>New Delhi, India</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Kisan Alert. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;