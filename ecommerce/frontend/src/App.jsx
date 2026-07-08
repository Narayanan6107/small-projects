import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context Providers
import { AuthProvider }  from './context/AuthContext';
import { CartProvider }  from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';

// Layout Components
import Navbar         from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home           from './pages/Home';
import ProductDetail  from './pages/ProductDetail';
import Cart           from './pages/Cart';
import Checkout       from './pages/Checkout';
import Login          from './pages/Login';
import Signup         from './pages/Signup';
import Orders         from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import SellerDashboard from './pages/SellerDashboard';

function App() {
  // Search state lives here so Navbar and Home can share it
  const [search, setSearch] = useState('');

  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <Navbar search={search} setSearch={setSearch} />

            <Routes>
              {/* Public routes */}
              <Route path="/"            element={<Home search={search} />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart"        element={<Cart />} />
              <Route path="/login"       element={<Login />} />
              <Route path="/signup"      element={<Signup />} />

              {/* User-only routes (any logged-in user) */}
              <Route path="/checkout" element={
                <ProtectedRoute roles={['user', 'seller', 'admin']}>
                  <Checkout />
                </ProtectedRoute>
              } />
              <Route path="/orders" element={
                <ProtectedRoute roles={['user', 'seller', 'admin']}>
                  <Orders />
                </ProtectedRoute>
              } />

              {/* Seller-only route */}
              <Route path="/seller" element={
                <ProtectedRoute roles={['seller', 'admin']}>
                  <SellerDashboard />
                </ProtectedRoute>
              } />

              {/* Admin-only route */}
              <Route path="/admin" element={
                <ProtectedRoute roles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Routes>

            <ToastContainer theme="colored" />
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
