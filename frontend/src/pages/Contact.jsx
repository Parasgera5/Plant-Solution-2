// frontend/src/pages/Contact.jsx
import { MapPin, Phone, Mail, MessageSquare, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pb-24 pt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">Get in Touch</h1>
        <p className="text-lg text-gray-600">
          Need help with the app, want to consult an agronomist, or looking to partner with your local Rythu Seva Kendra? Reach out to us.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-green-600" />
            <span>Send us a Message</span>
          </h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="+91 98765 43210" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject / Inquiry Type</label>
              <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all appearance-none">
                <option>App Support</option>
                <option>Agronomy Consultation</option>
                <option>Partnership Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
              <textarea rows="5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none" placeholder="How can we help you today?"></textarea>
            </div>

            <button type="button" className="w-full bg-green-600 text-white font-semibold py-4 rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-200">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info Cards */}
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-3xl p-8 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-6 border-b border-gray-700 pb-4">Direct Contact</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-green-400 mt-1" />
                <div>
                  <p className="font-medium">Toll-Free Helpline</p>
                  <p className="text-gray-400">1800-123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-green-400 mt-1" />
                <div>
                  <p className="font-medium">Email Support</p>
                  <p className="text-gray-400">support@kisanalert.in</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-green-400 mt-1" />
                <div>
                  <p className="font-medium">Operating Hours</p>
                  <p className="text-gray-400">Mon - Sat, 8:00 AM to 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin className="w-6 h-6 text-green-700" />
              <h3 className="text-xl font-bold text-green-900">Headquarters</h3>
            </div>
            <p className="text-green-800 leading-relaxed mb-4">
              Rythu Seva Kendra Innovation Hub<br />
              Block C, Agricultural Tech Park<br />
              New Delhi, India 110001
            </p>
            <button className="text-green-700 font-semibold hover:underline">Get Directions &rarr;</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;