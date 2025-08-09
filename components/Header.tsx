import React, { useState } from 'react';
import { bakeryName } from '../constants';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { user, loading, signInWithGoogle, signOutUser } = useAuth();
  const totalItems = getTotalItems();

  const navLinks = [
    { href: '#', text: 'Inicio' },
    { href: '#productos', text: 'Productos' },
    { href: '#sobre-nosotros', text: 'Sobre Nosotros' },
    { href: '#comentarios', text: 'Comentarios'},
    { href: '#contacto', text: 'Contacto' },
  ];

  const handleSignOut = (e: React.MouseEvent) => {
    e.preventDefault();
    if (loading) return;
    signOutUser();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };
  
  const handleSignIn = (e: React.MouseEvent) => {
    e.preventDefault();
    if (loading) return;
    signInWithGoogle();
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-3">
                <img 
                    src="https://i.pinimg.com/736x/84/5d/7f/845d7f4a50bc089f76273824dc540075.jpg" 
                    className="h-12 rounded-full" 
                    alt="Pasteleria Ruby Logo" 
                />
                <span className="text-2xl font-bold text-pink-600">
                  {bakeryName}
                </span>
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <nav className="flex items-baseline space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.text}
                  href={link.href}
                  className="px-4 py-2 text-base font-semibold text-slate-700 transition-all duration-300 hover:text-pink-600 bg-no-repeat bg-bottom [background-size:0%_2px] bg-gradient-to-r from-pink-500 to-pink-500 hover:[background-size:100%_2px]"
                >
                  {link.text}
                </a>
              ))}
            </nav>
            <button onClick={onCartClick} className="relative ml-4 text-gray-600 hover:text-pink-600 transition-colors" aria-label="Abrir carrito de compras">
              <i className="fas fa-shopping-cart text-2xl"></i>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center h-5 w-5 bg-pink-600 text-white text-xs font-bold rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            
            {/* --- Auth Section --- */}
            <div className="relative ml-4">
              {user ? (
                <div>
                  <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center space-x-2 focus:outline-none">
                    <img src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'U')}&background=fce7f3&color=db2777`} alt="User avatar" className="w-10 h-10 rounded-full" />
                  </button>
                  {isUserMenuOpen && (
                    <div onMouseLeave={() => setIsUserMenuOpen(false)} className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                      <div className="px-4 py-2 text-sm text-gray-700 border-b">
                        <p className="font-semibold">{user.displayName || 'Usuario'}</p>
                      </div>
                      <a href="#" onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-pink-100">
                        Cerrar Sesión
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <button onClick={signInWithGoogle} disabled={loading} className="px-4 py-2 bg-pink-600 text-white text-sm font-semibold rounded-full hover:bg-pink-700 transition-colors disabled:bg-pink-400 disabled:cursor-not-allowed">
                  Iniciar Sesión
                </button>
              )}
            </div>
            
          </div>
          <div className="-mr-2 flex items-center md:hidden">
             <button onClick={onCartClick} className="relative mr-2 text-gray-600 hover:text-pink-600 transition-colors" aria-label="Abrir carrito de compras">
              <i className="fas fa-shopping-cart text-2xl"></i>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center h-5 w-5 bg-pink-600 text-white text-xs font-bold rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="bg-pink-100 inline-flex items-center justify-center p-2 rounded-md text-pink-600 hover:text-pink-700 hover:bg-pink-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-pink-100 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Abrir menú principal</span>
              {!isMobileMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-pink-100 hover:text-pink-600 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.text}
              </a>
            ))}
            <div className="border-t border-gray-200 pt-2 mt-2">
              {user ? (
                <>
                  <div className="flex items-center px-3 py-2">
                    <img className="h-10 w-10 rounded-full" src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'U')}&background=fce7f3&color=db2777`} alt="" />
                    <div className="ml-3">
                      <div className="text-base font-medium text-gray-800">{user.displayName}</div>
                    </div>
                  </div>
                  <a href="#" onClick={handleSignOut} className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-pink-100 hover:text-pink-600 transition-colors">
                    Cerrar Sesión
                  </a>
                </>
              ) : (
                <a href="#" onClick={handleSignIn} className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-pink-100 hover:text-pink-600 transition-colors">
                  Iniciar Sesión
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
