// frontend/src/components/services/Alerts.jsx
import { useState } from 'react';
import { CloudRain, Radio, Smartphone, Mic, Send, CheckCircle2, AlertTriangle, MapPin } from 'lucide-react';

const Alerts = () => {
  const [targetRegion, setTargetRegion] = useState('');
  const [alertType, setAlertType] = useState('dry-spell');
  const [message, setMessage] = useState('');
  const [method, setMethod] = useState('sms'); // 'sms' or 'voice'
  const [isSending, setIsSending] = useState(false);
  const [successStatus, setSuccessStatus] = useState(null);

  const handleSendAlert = (e) => {
    e.preventDefault();
    if (!targetRegion || !message) return;
    
    setIsSending(true);
    setSuccessStatus(null);

    // Simulate hitting the Twilio (SMS) or Vapi.ai (Voice) backend endpoints
    setTimeout(() => {
      setSuccessStatus({
        deliveredCount: Math.floor(Math.random() * (5000 - 1000 + 1) + 1000), // Random number between 1k-5k
        region: targetRegion,
        type: method.toUpperCase(),
        time: new Date().toLocaleTimeString()
      });
      setIsSending(false);
      setMessage(''); // Clear message after sending
    }, 2500);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center space-x-3 mb-3">
        <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
          <Radio className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Broadcast Alerts</h2>
      </div>
      <p className="text-gray-500 mb-8 text-lg">
        Dispatch hyper-local weather advisories and dry-spell warnings via SMS or Voice Calls (Vapi.ai) in regional Indic languages.
      </p>

      <form onSubmit={handleSendAlert} className="space-y-8">
        
        {/* Step 1: Target & Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 border border-gray-100 rounded-3xl">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Target District / Region</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" required value={targetRegion} onChange={(e) => setTargetRegion(e.target.value)} 
                placeholder="e.g., Anantapur, Andhra Pradesh" 
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Alert Category</label>
            <div className="relative">
              <AlertTriangle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select 
                value={alertType} onChange={(e) => setAlertType(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
              >
                <option value="dry-spell">Dry-Spell Warning</option>
                <option value="heavy-rain">Heavy Rainfall Advisory</option>
                <option value="pest-outbreak">Pest Outbreak Alert</option>
                <option value="fertilizer">Fertilization Schedule</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Message Payload */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
            <span>Message Payload</span>
            <span className="text-blue-600 font-normal text-xs bg-blue-50 px-2 py-1 rounded-md">Auto-translates to local dialects</span>
          </label>
          <textarea 
            required rows="4" value={message} onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter the advisory message here. e.g., 'Expect severe dry spells over the next 4 days. Please utilize drip irrigation systems.'"
            className="w-full p-5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
          ></textarea>
        </div>

        {/* Step 3: Delivery Method */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">Select Delivery Method</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div 
              onClick={() => setMethod('sms')}
              className={`cursor-pointer p-5 rounded-2xl border-2 transition-all flex items-start space-x-4 ${method === 'sms' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
            >
              <div className={`p-3 rounded-full ${method === 'sms' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">SMS Broadcast</h4>
                <p className="text-sm text-gray-500 mt-1">Send localized text messages via Twilio / Fast2SMS gateway.</p>
              </div>
            </div>

            <div 
              onClick={() => setMethod('voice')}
              className={`cursor-pointer p-5 rounded-2xl border-2 transition-all flex items-start space-x-4 ${method === 'voice' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}
            >
              <div className={`p-3 rounded-full ${method === 'voice' ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                <Mic className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">AI Voice Call</h4>
                <p className="text-sm text-gray-500 mt-1">Initiate automated native-language phone calls via Vapi.ai.</p>
              </div>
            </div>

          </div>
        </div>

        <button 
          type="submit" disabled={isSending || !message || !targetRegion} 
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-colors disabled:bg-gray-400 flex items-center justify-center space-x-2 shadow-lg shadow-blue-200 text-lg"
        >
          {isSending ? (
            <><Radio className="w-5 h-5 animate-pulse" /><span>Broadcasting to Network...</span></>
          ) : (
            <><Send className="w-5 h-5" /><span>Dispatch Advisory</span></>
          )}
        </button>
      </form>

      {/* Success Feedback Panel */}
      {successStatus && (
        <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-3xl animate-in slide-in-from-bottom-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-green-900">Broadcast Successful</h3>
              <p className="text-green-800 text-sm">
                Successfully routed to telecommunication gateways.
              </p>
            </div>
          </div>
          
          <div className="bg-white px-5 py-3 rounded-2xl border border-green-100 shadow-sm flex flex-col justify-center">
            <div className="flex justify-between text-xs text-gray-500 mb-1 space-x-6">
              <span>Recipients</span>
              <span>Method</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-sm">
              <span>{successStatus.deliveredCount.toLocaleString()} farmers</span>
              <span className={successStatus.type === 'SMS' ? 'text-blue-600' : 'text-purple-600'}>{successStatus.type}</span>
            </div>
            <div className="text-xs text-gray-400 mt-2 border-t border-gray-100 pt-1 text-right">
              {successStatus.time} • {successStatus.region}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alerts;