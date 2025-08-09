import React from 'react';
import { useAuth } from '../hooks/useAuth';
import SectionTitle from './SectionTitle';

const LoginPrompt: React.FC<{ message: string }> = ({ message }) => {
    const { signInWithGoogle, loading } = useAuth();

    return (
        <div className="flex-grow flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 min-h-[60vh]">
            <div className="max-w-md w-full space-y-8 text-center bg-white p-10 rounded-xl shadow-lg">
                <SectionTitle>Acceso Restringido</SectionTitle>
                <p className="text-gray-600">{message}</p>
                <button
                    onClick={signInWithGoogle}
                    disabled={loading}
                    className="group relative w-full flex justify-center items-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:bg-pink-300 disabled:cursor-not-allowed"
                >
                    <i className="fab fa-google mr-3 h-5 w-5"></i>
                    Iniciar Sesión con Google
                </button>
                <a href="#" className="mt-4 inline-block text-pink-600 hover:text-pink-800">&larr; Volver a la tienda</a>
            </div>
        </div>
    );
};

export default LoginPrompt;
