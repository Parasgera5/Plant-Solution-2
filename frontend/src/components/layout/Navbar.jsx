// frontend/src/components/layout/Navbar.jsx
import { Link } from 'react-router-dom';
import { Sprout, Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../../store/useAuthStore';
import AuthModal from '../AuthModal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Bring in the auth state
  const { user, logout } = useAuthStore();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Vlogs', path: '/vlogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed w-full z-40 top-0 start-0 border-b border-gray-200/50 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
          
          <Link to="/" className="flex items-center space-x-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <span className="self-center text-2xl font-bold whitespace-nowrap text-green-900">
              Kisan Alert
            </span>
          </Link>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-500 rounded-lg hover:bg-gray-100">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium md:space-x-8 md:flex-row md:mt-0">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="block py-2 px-3 text-gray-900 hover:text-green-700 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Dynamic Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-green-800 font-medium">
                  <UserIcon className="w-5 h-5" />
                  <span>{user.name}</span>
                </div>
                <button 
                  onClick={logout}
                  className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center space-x-1"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowAuthModal(true)}
                className="text-green-700 bg-green-100 hover:bg-green-200 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-all"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mount the Modal outside the nav flow */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};

export default Navbar;