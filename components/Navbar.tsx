import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'landing' | 'login' | 'signup') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md border-slate-200 py-4 shadow-sm' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 z-50 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white text-lg">S</span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              SiteZero
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 bg-white/50 rounded-full p-1 border border-white/50 backdrop-blur-md absolute left-1/2 -translate-x-1/2 shadow-sm">
            {['Features', 'How It Works', 'Pricing', 'Blog'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(/\s/g, '-')}`} 
                onClick={() => onNavigate('landing')}
                className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors rounded-full hover:bg-white"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => onNavigate('login')}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Log in
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="group relative inline-flex h-9 items-center justify-center overflow-hidden rounded-full bg-slate-900 px-6 font-medium text-white transition-all hover:bg-blue-600 shadow-md"
            >
              <span className="mr-2 text-sm">Get Started</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden z-50">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-900">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden text-center">
          <a href="#features" className="text-3xl font-bold text-slate-900 tracking-tight" onClick={() => { setMobileMenuOpen(false); onNavigate('landing'); }}>Features</a>
          <a href="#how-it-works" className="text-3xl font-bold text-slate-900 tracking-tight" onClick={() => { setMobileMenuOpen(false); onNavigate('landing'); }}>How It Works</a>
          <a href="#pricing" className="text-3xl font-bold text-slate-900 tracking-tight" onClick={() => { setMobileMenuOpen(false); onNavigate('landing'); }}>Pricing</a>
          <div className="flex flex-col gap-4 w-full px-10">
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigate('login'); }}
              className="w-full py-4 text-xl font-bold text-slate-900 hover:text-blue-600"
            >
              Log In
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigate('signup'); }}
              className="w-full bg-blue-600 text-white py-4 rounded-full text-xl font-bold shadow-xl"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;