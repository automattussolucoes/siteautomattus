import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useStore } from '../context/Store';

const Navbar: React.FC = () => {
  const { siteSettings } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-white font-semibold' : 'text-slate-300 hover:text-white';
  const mobileIsActive = (path: string) => location.pathname === path ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white';

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Automação', path: '/automation' },
    { name: 'Sistemas', path: '/systems' },
    { name: 'IA', path: '/ai' },
    { name: 'Energia', path: '/energy' },
    { name: 'Parceiros', path: '/partners' },
    { name: 'Produtos', path: '/products' },
    { name: 'Consultoria', path: '/consulting' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src={siteSettings.logoUrl} 
                alt={siteSettings.siteName} 
                className="h-[20px] md:h-[24px] w-auto object-contain brightness-110" 
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden xl:flex space-x-6">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className={`text-sm ${isActive(link.path)}`}>
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/admin" className="text-sm font-medium text-slate-400 hover:text-white">
              Admin
            </Link>
            <a href="#contact" className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/50">
              Fale Conosco
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-300 hover:text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-slate-900 border-t border-slate-800 absolute w-full shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className={`block px-3 py-2 rounded-md text-base font-medium ${mobileIsActive(link.path)}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-white">Admin Login</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
