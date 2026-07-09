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
    { name: 'AI Workspace', path: '#ai-workspace' },
    { name: 'Encyclopedia', path: '#encyclopedia' },
    { name: 'Contact', path: '#contact' },
  ];

  const handleScroll = (e, path) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="fixed w-full z-40 top-0 start-0 border-b border-gray-200/50 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
          
          <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center space-x-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <span className="self-center text-2xl font-bold whitespace-nowrap text-green-900">Kisan Alert</span>
          </a>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-500 rounded-lg">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium md:space-x-8 md:flex-row md:mt-0">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.path} onClick={(e) => handleScroll(e, link.path)} className="block py-2 px-3 text-gray-900 hover:text-green-700 transition-colors cursor-pointer">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-green-800 font-medium">
                  <UserIcon className="w-5 h-5" /><span>{user.name}</span>
                </div>
                <button onClick={logout} className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowAuthModal(true)} className="text-green-700 bg-green-100 hover:bg-green-200 font-medium rounded-lg text-sm px-5 py-2.5 transition-all">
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