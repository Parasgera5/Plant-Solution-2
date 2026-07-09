// frontend/src/components/layout/Navbar.jsx
import { Sprout, Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../../store/useAuthStore';
import AuthModal from '../AuthModal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, logout } = useAuthStore();

  const navLinks = [
    { name: 'Home', path: '#home' },
    { name: 'About', path: '#about' },
    { name: 'Services', path: '#services' },
    { name: 'How it Works', path: '#how-it-works' }, // NEW
    { name: 'AI Workspace', path: '#ai-workspace' },
    { name: 'Vlogs', path: '#vlogs' }, // ADDED VLOGS
    { name: 'Encyclopedia', path: '#encyclopedia' },
    { name: 'Contact', path: '#contact' },
  ];

  const handleScroll = (e, path) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, null, path);
    }
  };

  return (
    <>
      {/* Enhanced Glassmorphism for Navbar */}
      <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/20 bg-white/60 backdrop-blur-xl shadow-sm">
        <div className="max-w-[90rem] mx-auto flex flex-wrap items-center justify-between p-4">
          
          <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center space-x-2">
            <div className="bg-green-600 p-2 rounded-xl">
              <Sprout className="h-6 w-6 text-white" />
            </div>
            <span className="self-center text-2xl font-black tracking-tight text-green-950">Kisan Alert</span>
          </a>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-700 rounded-lg bg-white/50 backdrop-blur-md">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-semibold md:space-x-6 md:flex-row md:mt-0 bg-white/80 md:bg-transparent rounded-2xl backdrop-blur-md border border-white/50 md:border-0">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.path} onClick={(e) => handleScroll(e, link.path)} className="block py-2 px-3 text-green-950 hover:text-green-600 transition-colors cursor-pointer text-sm tracking-wide">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4 bg-white/70 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/50">
                <div className="flex items-center space-x-2 text-green-900 font-bold">
                  <UserIcon className="w-5 h-5" /><span>{user.name}</span>
                </div>
                <button onClick={logout} className="text-red-600 hover:bg-red-100 p-2 rounded-lg transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowAuthModal(true)} className="text-white bg-green-600 hover:bg-green-700 font-semibold rounded-xl text-sm px-6 py-3 transition-all shadow-lg shadow-green-600/30">
                Login / Register
              </button>
            )}
          </div>
        </div>
      </nav>
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};

export default Navbar;