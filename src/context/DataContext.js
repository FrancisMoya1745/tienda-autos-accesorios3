import React, { createContext, useState, useContext } from 'react';

// Datos iniciales de productos (simulación de 'BD')
const initialProducts = [
  { id: 1, name: 'Neumáticos Premium', price: 120000, description: 'Mayor agarre y durabilidad. Perfecto para caminos difíciles.', category: 'Neumáticos', isOffer: true, img: 'https://via.placeholder.com/400x200/228B22/FFFFFF?text=Neumático+Premium', stock: 15 },
  { id: 2, name: 'Aceite Sintético 5W-30', price: 45000, description: 'Máxima protección para motor y ahorro de combustible.', category: 'Lubricantes', isOffer: false, img: 'https://via.placeholder.com/400x200/20B2AA/FFFFFF?text=Aceite+Sintético', stock: 4 },
  { id: 3, name: 'Funda de Asiento Cuero', price: 80000, description: 'Lujo y comodidad para tu auto, fácil de instalar.', category: 'Accesorios', isOffer: true, img: 'https://via.placeholder.com/400x200/FFD700/000000?text=Funda+Cuero', stock: 8 },
  { id: 4, name: 'Batería de Alto Rendimiento', price: 95000, description: 'Potencia y arranque confiable en cualquier clima.', category: 'Repuestos', isOffer: false, img: 'https://via.placeholder.com/400x200/FFA500/FFFFFF?text=Batería+Auto', stock: 2 },
];

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  
  // Simulación de usuario logueado como 'admin' (para probar el Dashboard)
  // CAMBIA a 'null' si quieres probar el Login/Registro: 
  const [user, setUser] = useState({ name: 'Admin', role: 'admin' }); 

  // FUNCIONES CRUD PARA PRODUCTOS
  const addProduct = (newProduct) => {
    setProducts(prev => [...prev, { ...newProduct, id: Date.now(), stock: 10 }]); 
  };

  const updateProduct = (updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // FUNCIONES DE CARRITO
  const getProductById = (id) => products.find(p => p.id === parseInt(id));

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const getTotalCartItems = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  const contextValue = {
    products,
    cart,
    user,
    setUser,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    addToCart,
    getTotalCartItems,
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);