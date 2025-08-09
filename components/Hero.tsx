import React, { useState, useEffect } from 'react';
import { heroImages } from '../constants';

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 3000); // Cambia la imagen cada 3 segundos

    return () => clearInterval(intervalId); // Limpia el intervalo al desmontar el componente
  }, []);

  return (
    <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${image}')` }}
          aria-hidden={index !== currentIndex}
        />
      ))}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}>
          Horneando Momentos de Felicidad
        </h1>
        <p className="max-w-2xl text-lg sm:text-xl font-light" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.6)' }}>
          Descubre el sabor de la tradición y la creatividad en cada uno de nuestros postres.
        </p>
        <a 
          href="#productos" 
          className="mt-8 px-8 py-3 bg-pink-600 text-white font-bold rounded-full hover:bg-pink-700 transition-transform transform hover:scale-105 shadow-lg"
        >
          Ver Productos
        </a>
      </div>
    </div>
  );
};

export default Hero;