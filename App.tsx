import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCarousel from './components/ProductCarousel';
import SectionTitle from './components/SectionTitle';
import Footer from './components/Footer';
import CommentsSection from './components/CommentsSection';
import CartSidebar from './components/CartSidebar';
import AdminPanel from './components/AdminPanel';
import { aboutUsText, bakeryName } from './constants';
import { useAuth } from './hooks/useAuth';
import LoginPrompt from './components/LoginPrompt';

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [route, setRoute] = useState(window.location.hash);
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderContent = () => {
    if (route === '#/panel-de-control') {
      if (loading) {
        return (
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-gray-500">Cargando...</div>
          </div>
        );
      }
      
      // En una aplicación real, deberías verificar si el UID del usuario
      // corresponde a un administrador.
      // const isAdmin = adminUIDs.includes(user?.uid);
      if (user) {
        return <AdminPanel />;
      }
      
      return <LoginPrompt message="Debes iniciar sesión para acceder al panel de administrador." />;
    }

    return (
       <main>
        <Hero />

        <section id="productos" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <SectionTitle>Nuestros Favoritos</SectionTitle>
            <div className="mt-12">
              <ProductCarousel />
            </div>
          </div>
        </section>

        <section id="sobre-nosotros" className="bg-pink-100 py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <SectionTitle>Sobre {bakeryName}</SectionTitle>
            <p className="mt-6 text-lg text-gray-700 leading-relaxed">
              {aboutUsText}
            </p>
            <img src="https://picsum.photos/800/400?random=10" alt="Interior de la pastelería" className="mt-10 rounded-lg shadow-xl mx-auto" />
          </div>
        </section>
        
        <CommentsSection />

      </main>
    );
  };


  return (
    <div className="font-serif text-gray-800 bg-stone-50 min-h-screen flex flex-col">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <div className="flex-grow">
        {renderContent()}
      </div>
      <Footer />
    </div>
  );
};

export default App;