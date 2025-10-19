import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Vistas de la Tienda
import Home from './pages/shop/Home';
import ProductList from './pages/shop/ProductList';
import ProductDetail from './pages/shop/ProductDetail';
import Cart from './pages/shop/Cart';
import Checkout from './pages/shop/Checkout';
import Blogs from './pages/shop/Blogs';
import Nosotros from './pages/shop/Nosotros';
import Contacto from './pages/shop/Contacto';

// Vistas de Autenticación
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Vistas de Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductManagement from './pages/admin/ProductManagement';

import { useData } from './context/DataContext';

// Componente Layout principal
const ShopLayout = () => (
  <>
    <Header />
    {/* minHeight asegura que el footer siempre esté abajo en páginas cortas */}
    <div className="container" style={{ minHeight: '80vh' }}>
      <Outlet /> 
    </div>
    <Footer />
  </>
);

// Componente para Proteger Rutas
const ProtectedRoute = ({ children }) => {
  const { user } = useData();
  // Simulación: solo permite el acceso si el usuario tiene rol 'admin'
  return user && user.role === 'admin' ? children : <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<ShopLayout />}>
          <Route index element={<Home />} />
          <Route path="productos" element={<ProductList />} />
          <Route path="productos/:id" element={<ProductDetail />} />
          <Route path="ofertas" element={<ProductList filter="ofertas" />} />
          
          {/* Rutas Migradas de HTML */}
          <Route path="blogs" element={<Blogs />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="contacto" element={<Contacto />} />

          {/* Carrito y Pago */}
          <Route path="carrito" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="pago-exitoso" element={<h2 className="text-success text-center my-5">✅ Pago Exitoso!</h2>} />
          <Route path="pago-error" element={<h2 className="text-danger text-center my-5">❌ Error en el Pago!</h2>} />

          {/* Autenticación */}
          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Register />} />
        </Route>

        {/* Rutas del Dashboard (Protegidas) */}
        <Route 
          path="/admin" 
          element={<ProtectedRoute><ShopLayout /></ProtectedRoute>} 
        >
          <Route index element={<AdminDashboard />} />
          <Route path="productos" element={<ProductManagement />} />
        </Route>
        
        {/* Ruta 404 */}
        <Route path="*" element={<h2 className="text-center my-5">404 - Página No Encontrada</h2>} />
      </Routes>
    </Router>
  );
};

export default App;