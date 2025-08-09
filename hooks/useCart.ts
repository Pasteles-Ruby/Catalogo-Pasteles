import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import type { CartContextType } from '../types';

export const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context;
};