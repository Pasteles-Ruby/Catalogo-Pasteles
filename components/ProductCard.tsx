import React, { useState } from 'react';
import type { Product } from '../types';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return price.toLocaleString('es-MX', {
      style: 'currency',
      currency: 'MXN',
    });
  };

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-2xl duration-300">
      <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full z-10">
        {product.category}
      </div>
      <div className="overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 h-10 flex-grow">{product.description}</p>
        <div className="mt-auto flex justify-between items-center">
          <span className="text-xl font-semibold text-pink-600">{formatPrice(product.price)}</span>
          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`px-4 py-2 rounded-full font-semibold text-white transition-all duration-300 ease-in-out flex items-center space-x-2 ${
              isAdded
                ? 'bg-green-500 cursor-not-allowed'
                : 'bg-pink-600 hover:bg-pink-700 transform hover:scale-105'
            }`}
          >
            {isAdded ? (
                <i className="fas fa-check"></i>
            ) : (
                <i className="fas fa-shopping-cart"></i>
            )}
            <span>{isAdded ? '¡Agregado!' : 'Agregar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;