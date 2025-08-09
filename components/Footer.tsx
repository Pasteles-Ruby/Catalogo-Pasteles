import React from 'react';
import { bakeryName } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contacto" className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold text-pink-400">{bakeryName}</h3>
            <p className="mt-2 text-gray-400">Horneando momentos de felicidad desde 2015.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-pink-400">Contacto</h3>
            <ul className="mt-2 space-y-1 text-gray-400">
              <li><i className="fas fa-map-marker-alt mr-2 text-pink-400"></i>Av. Siempre Viva 123, Ciudad</li>
              <li><i className="fas fa-phone mr-2 text-pink-400"></i>(55) 1234-5678</li>
              <li><i className="fas fa-envelope mr-2 text-pink-400"></i>contacto@dulcerincon.com</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-pink-400">Síguenos</h3>
            <div className="flex justify-center md:justify-start mt-4 space-x-6">
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <span className="sr-only">Facebook</span>
                <i className="fab fa-facebook-f text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <span className="sr-only">Instagram</span>
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <span className="sr-only">Twitter</span>
                <i className="fab fa-twitter text-xl"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center">
          <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} {bakeryName}. Todos los derechos reservados.</p>
           <div className="mt-4">
            <a href="#/panel-de-control" className="text-sm text-gray-500 hover:text-pink-400 transition-colors">Panel de Administrador</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;