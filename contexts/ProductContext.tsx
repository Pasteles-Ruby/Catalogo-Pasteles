import React, { createContext, useState, useEffect, ReactNode, FC } from 'react';
import type { ProductContextType, Product, NewProduct, Category } from '../types';
import { db } from '../firebase';
import { collection, onSnapshot, query, addDoc, doc, deleteDoc } from 'firebase/firestore';

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
    children: ReactNode;
}

export const ProductProvider: FC<ProductProviderProps> = ({ children }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loadingCategories, setLoadingCategories] = useState<boolean>(true);
    
    // Escuchar cambios en la colección de productos en tiempo real.
    useEffect(() => {
        setLoading(true);
        const q = query(collection(db, "products"));
        
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const productsData: Product[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                productsData.push({
                    id: doc.id,
                    name: data.name,
                    description: data.description,
                    price: data.price,
                    imageUrl: data.imageUrl,
                    category: data.category || 'Sin categoría', // Campo nuevo
                });
            });
            setProducts(productsData);
            setLoading(false);
        }, (error) => {
            console.error("Error al obtener productos de Firestore: ", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Escuchar cambios en la colección de categorías en tiempo real.
    useEffect(() => {
        setLoadingCategories(true);
        const q = query(collection(db, "categories"));

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const categoriesData: Category[] = [];
            querySnapshot.forEach((doc) => {
                categoriesData.push({ id: doc.id, ...doc.data() } as Category);
            });
            setCategories(categoriesData);
            setLoadingCategories(false);
        }, (error) => {
            console.error("Error al obtener categorías de Firestore: ", error);
            setLoadingCategories(false);
        });

        return () => unsubscribe();
    }, []);

    const addProduct = async (newProductData: NewProduct) => {
        try {
            await addDoc(collection(db, 'products'), newProductData);
        } catch (error) {
            console.error("Error al agregar producto: ", error);
            throw error;
        }
    };

    const deleteProduct = async (productId: string) => {
        try {
            await deleteDoc(doc(db, 'products', productId));
        } catch (error) {
            console.error("Error al eliminar producto: ", error);
            throw error;
        }
    };

    const value = {
        products,
        loading,
        categories,
        loadingCategories,
        addProduct,
        deleteProduct
    };

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
};