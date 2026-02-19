import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';
import Profile from './pages/Profile';
import './index.css';

import MainLayout from './components/MainLayout';
import Coupons from './pages/Coupons';
import Collections from './pages/Collections';
import Boutiques from './pages/Boutiques';
import Craftsmanship from './pages/Craftsmanship';

function App() {
  return (
    <Routes>
      {/* Pages with Main Layout (Header + Footer) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/boutiques" element={<Boutiques />} />
        <Route path="/craftsmanship" element={<Craftsmanship />} />
      </Route>

      {/* Standalone Pages */}
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;
