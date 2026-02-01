import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { useStore } from '../context/Store';

const Navbar: React.FC = () => {
  const { siteSettings, cart } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-white font-semibold' : 'text-slate-300 hover:text-white';
  const mobileIsActive = (path: string) => location.pathname === path ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white';

  const navLinks = [
    { name: 'Automação', sub: 'Empresas e Casas', path: '/automacao' },
    { name: 'CRM IA', sub: 'Chatbot', path: '/crm-chatbot' },
    { name: 'PDV', sub: 'Varejo e Food', path: '/pdv' },
    { name: 'Energia', sub: 'Solar', path: '/energia' },
    { name: 'Links', sub: 'Indicações', path: '/links' },
    { name: 'Blog', sub: 'Tendências', path: '/blog' },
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
          <nav className="hidden xl:flex items-center space-x-6">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex flex-col group py-2 px-1 transition-all ${location.pathname === link.path ? 'opacity-100' : 'opacity-85 hover:opacity-100'}`}
              >
                <span className={`text-[15px] font-black tracking-tight leading-none ${location.pathname === link.path ? 'text-blue-400' : 'text-white'}`}>
                  {link.name}
                </span>
                <span className="text-[12px] font-bold text-slate-300 mt-0.5 tracking-tighter group-hover:text-white transition-colors">
                  {link.sub}
                </span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/loja" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
              <ShoppingBag size={20} />
              <span className="text-sm font-medium">Loja</span>
            </Link>
            <Link to="/carrinho" className="relative p-2 text-slate-300 hover:text-white transition-colors">
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-slate-900 animate-in zoom-in-50 duration-300">
                  {cart.length}
                </span>
              )}
            </Link>
            <Link to={useStore().isAuthenticated ? "/conta" : "/admin/login"} className="bg-slate-800 text-white p-2.5 rounded-xl hover:bg-slate-700 transition-all border border-slate-700">
              <User size={20} />
            </Link>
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
                className={`flex flex-col px-4 py-3 rounded-xl transition-all ${location.pathname === link.path ? 'bg-slate-800' : 'hover:bg-slate-800/50'}`}
              >
                <span className={`text-base font-black tracking-tight ${location.pathname === link.path ? 'text-blue-400' : 'text-white'}`}>
                  {link.name}
                </span>
                <span className="text-[12px] font-bold text-slate-400 mt-0.5">
                  {link.sub}
                </span>
              </Link>
            ))}
            <Link
              to="/loja"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-blue-500 hover:text-blue-400"
            >
              <ShoppingBag size={20} /> Loja
            </Link>
            <Link
              to="/carrinho"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-blue-500 hover:text-blue-400"
            >
              <ShoppingCart size={20} /> Carrinho ({cart.length})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
