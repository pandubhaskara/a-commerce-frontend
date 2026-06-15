import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';

import Home from './pages/Home/Home';

// Placeholders for other routes
import ProductList from './pages/ProductList/ProductList';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import Cart from './pages/Cart/Cart';
const Checkout = () => <div className="container section"><h1>Checkout</h1></div>;
const Login = () => <div className="container section"><h1>Login</h1></div>;
const Register = () => <div className="container section"><h1>Register</h1></div>;
const Dashboard = () => <div className="container section"><h1>Dashboard</h1></div>;
const OrderHistory = () => <div className="container section"><h1>Order History</h1></div>;

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<ProductList />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="account" element={<Dashboard />} />
              <Route path="account/orders" element={<OrderHistory />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
