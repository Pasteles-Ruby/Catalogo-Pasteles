import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import type { NewProduct } from '../types';

const AdminPanel: React.FC = () => {
  const { products, addProduct, deleteProduct, categories, loadingCategories } = useProducts();
  const [newProduct, setNewProduct] = useState<NewProduct>({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    category: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description || newProduct.price <= 0 || !newProduct.imageUrl || !newProduct.category) {
      setError('Todos los campos son obligatorios y el precio debe ser mayor a cero.');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    
    try {
      await addProduct(newProduct);
      // Reset form and give feedback
      setNewProduct({ name: '', description: '', price: 0, imageUrl: '', category: '' });
      setTimeout(() => {
          setIsSubmitting(false);
      }, 2000);
    } catch (err) {
      setError('Hubo un error al guardar el producto.');
      setIsSubmitting(false);
    }
  };
  
  const formatPrice = (price: number) => {
    return price.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
  };

  return (
    <div className="bg-gray-100 min-h-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <a href="#" className="text-pink-600 hover:text-pink-800 mb-6 inline-block">&larr; Volver a la tienda</a>
        <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-8">Panel de Administrador</h1>

        {/* Add Product Form */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Agregar Nuevo Producto</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre del Producto</label>
              <input type="text" name="name" id="name" value={newProduct.name} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descripción</label>
              <textarea name="description" id="description" value={newProduct.description} onChange={handleInputChange} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500"></textarea>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">Precio (MXN)</label>
                  <input type="number" name="price" id="price" value={newProduct.price || ''}  onChange={handleInputChange} min="0" step="0.50" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
                </div>
                 <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700">Categoría</label>
                    <select name="category" id="category" value={newProduct.category} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" disabled={loadingCategories}>
                        <option value="" disabled>{loadingCategories ? 'Cargando...' : 'Selecciona una categoría'}</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                    </select>
                </div>
             </div>
             <div>
                <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">URL de la Imagen</label>
                <input type="text" name="imageUrl" id="imageUrl" value={newProduct.imageUrl} onChange={handleInputChange} placeholder="https://picsum.photos/400/300" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
             </div>
             {error && <p className="text-red-500 text-sm">{error}</p>}
             <div>
                <button type="submit" disabled={isSubmitting} className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-colors ${isSubmitting ? 'bg-green-500' : 'bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500'}`}>
                  {isSubmitting ? '¡Guardado!' : 'Guardar Producto'}
                </button>
             </div>
          </form>
        </div>

        {/* Current Products List */}
        <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Productos Actuales ({products.length})</h2>
            <div className="space-y-4">
                {products.map(product => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-md hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                            <img src={product.imageUrl} alt={product.name} className="w-16 h-16 rounded-md object-cover"/>
                            <div>
                                <p className="font-semibold text-gray-900">{product.name}</p>
                                <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
                                <span className="text-xs font-medium bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">{product.category}</span>
                            </div>
                        </div>
                        <button onClick={() => deleteProduct(product.id)} className="text-red-500 hover:text-red-700 transition-colors font-semibold" aria-label={`Eliminar ${product.name}`}>
                            <i className="fas fa-trash-alt mr-2"></i>
                            Eliminar
                        </button>
                    </div>
                ))}
                {products.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No hay productos para mostrar. Agrega uno desde el formulario de arriba.</p>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;