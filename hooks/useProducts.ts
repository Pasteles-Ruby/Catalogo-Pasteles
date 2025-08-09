import { useContext } from 'react';
import { ProductContext } from '../contexts/ProductContext';
import type { ProductContextType } from '../types';

export const useProducts = (): ProductContextType => {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error('useProducts debe ser usado dentro de un ProductProvider');
    }
    return context;
};