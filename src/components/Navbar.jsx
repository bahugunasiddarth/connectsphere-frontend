import { Link, useNavigate } from 'react-router-dom';
import { 
  HomeIcon, 
  UserIcon, 
  ArrowRightOnRectangleIcon, 
  ArrowLeftOnRectangleIcon,
  BellIcon,
  EnvelopeIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import { Zap, ZapIcon, Search, UserRound, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-3'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.03 }}>
            <Link to="/" className="flex items-center space-x-2 text-blue-600 font-bold text-xl">
              <ZapIcon className="h-6 w-6 text-blue-600" />
              <span className="text-blue-600">
                ConnectSphere
              </span>
              {user?.isPremium}
            </Link>
          </motion.div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Search people, posts..."
                className="w-full pl-4 pr-10 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600">
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search Button */}
            <button 
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>

            <NavLink to="/" icon={<HomeIcon className="h-5 w-5" />} label="Home" />
            
            {user ? (
              <>
                <NavLink 
                  to={`/profile/${user._id}`} 
                  icon={<UserIcon className="h-5 w-5" />} 
                  label="Profile" 
                />
                <NavLink 
                  to="/" 
                  icon={<BellIcon className="h-5 w-5" />} 
                  label="Notifications" 
                  badge={3} // Example notification count
                />
                <NavLink 
                  to="/" 
                  icon={<EnvelopeIcon className="h-5 w-5" />} 
                  label="Messages" 
                />
                <NavLink 
                  to="/" 
                  icon={<Cog6ToothIcon className="h-5 w-5" />} 
                  label="Settings" 
                />
                
                <motion.button 
                  onClick={logout}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="hidden md:inline">Logout</span>
                </motion.button>
                
                {/* User Avatar */}
                {user.avatar && (
                  <Link to={`/profile/${user._id}`} className="ml-2">
                    <motion.img 
                      src={user.avatar} 
                      alt="User Avatar"
                      className="h-8 w-8 rounded-full object-cover border-2 border-blue-600"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    />
                  </Link>
                )}
              </>
            ) : (
              <>
                <NavLink 
                  to="/login" 
                  icon={<ArrowRightOnRectangleIcon className="h-5 w-5" />} 
                  label="Login" 
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all block"
                  >
                    Sign Up
                  </Link>
                </motion.div>
              </>
            )}
          </div>
        </div>

        {/* Mobile Search Modal */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white shadow-md p-4 md:hidden"
            >
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  placeholder="Search..."
                  className="flex-1 px-4 py-2 rounded-l-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button 
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-r-full hover:bg-blue-700 transition-colors"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                </button>
                <button 
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="ml-2 text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Adjusted spacer to match exact navbar height */}
      <div className="h-14 md:h-16"></div>
    </>
  );
};

// Reusable NavLink component
const NavLink = ({ to, icon, label, badge }) => (
  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
    <Link 
      to={to} 
      className="hidden md:flex items-center space-x-1 text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors relative"
    >
      {icon}
      <span>{label}</span>
      {badge && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {badge}
        </span>
      )}
    </Link>
    <Link 
      to={to} 
      className="md:hidden p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors relative"
    >
      {icon}
      {badge && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {badge}
        </span>
      )}
    </Link>
  </motion.div>
);

export default Navbar;