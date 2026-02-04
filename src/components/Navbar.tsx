import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, User } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user] = useState<{ name: string } | null>(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Platform Dashboard', path: '/dashboard' },
  ];

  const isHome = location.pathname === '/';
  
  // Navbar style changes based on scroll and page
  const navClass = `fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    scrolled || !isHome ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
  }`;

  const linkClass = (path: string) => `px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
    location.pathname === path
      ? 'bg-primary text-white shadow-sm'
      : scrolled || !isHome
        ? 'text-gray-600 hover:text-primary hover:bg-green-50'
        : 'text-white/90 hover:text-white hover:bg-white/10'
  }`;

  const logoClass = `font-bold text-xl tracking-tight flex items-center gap-2 ${
    scrolled || !isHome ? 'text-gray-800' : 'text-white'
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className={logoClass}>
              <div className={`p-1.5 rounded-lg ${scrolled || !isHome ? 'bg-primary/10' : 'bg-white/20 backdrop-blur-sm'}`}>
                <Leaf className={`h-5 w-5 ${scrolled || !isHome ? 'text-primary' : 'text-white'}`} />
              </div>
              <span>FoodSecure AI</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={linkClass(item.path)}
              >
                {item.name}
              </Link>
            ))}
            {user ? (
               <div className={`ml-4 flex items-center gap-3 px-4 py-1.5 rounded-full border transition-all ${
                 scrolled || !isHome 
                   ? 'bg-white border-green-100 text-gray-700' 
                   : 'bg-white/10 border-white/20 text-white backdrop-blur-md'
               }`}>
                 <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                   <User className="h-4 w-4" />
                 </div>
                 <span className="text-sm font-medium pr-2">{user.name.split(' ')[0]}</span>
               </div>
            ) : (
              <Link 
                to="/auth"
                className={`ml-4 px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm ${
                scrolled || !isHome 
                  ? 'bg-primary text-white hover:bg-green-700' 
                  : 'bg-white text-primary hover:bg-gray-100'
              }`}>
                Sign In (Farmer / Needy)
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none ${
                scrolled || !isHome ? 'text-gray-600 hover:text-primary' : 'text-white hover:text-white/80'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${
                  location.pathname === item.path
                    ? 'bg-green-50 text-primary'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100">
              <button className="w-full bg-primary text-white px-4 py-3 rounded-lg font-medium shadow-sm">
                Get Involved
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
