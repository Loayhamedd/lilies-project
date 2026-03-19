import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import { CartProvider } from './core/context/CartContext';
import { AuthProvider } from './core/context/AuthContext';
import { AdminAuthProvider } from './core/context/AdminAuthContext';
import { CombinedAuthProvider } from './core/context/CombinedAuthProvider';
import { ProductProvider } from './core/context/ProductContext';
import { BoxProvider } from './core/context/BoxContext';
import { CategoryProvider } from './core/context/CategoryContext';
import { CustomBoxProvider } from './core/context/CustomBoxContext';

import Header from './core/components/layout/Header';
import Footer from './core/components/layout/Footer';
import FloatingButtons from './core/components/layout/FloatingButtons';

// صفحات الموقع
import HomePage from './features/home/HomePage';
import ProductsPage from './features/products/pages/ProductsPage';
import ProductDetailPage from './features/products/pages/ProductDetailPage';
import CheckoutPage from './features/checkout/pages/CheckoutPage';
import NewCollectionPage from './features/static/pages/NewCollectionPage';
import AboutPage from './features/static/pages/AboutPage';
import ContactPage from './features/static/pages/ContactPage';
import FavoritesPage from './features/user/pages/FavoritesPage';
import AccountPage from './features/user/pages/AccountPage';
import LoginPage from './features/auth/pages/LoginPage';
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage';
import ResetPasswordPage from './features/auth/pages/ResetPasswordPage';
import BoxesPage from './features/boxes/pages/BoxesPage';
import BoxDetailPage from './features/boxes/pages/BoxDetailPage';
import CustomBoxPage from './features/boxes/pages/CustomBoxPage';

// صفحات لوحة التحكم
import AdminLayout from './features/admin/components/layout/AdminLayout';
import Dashboard from './features/admin/pages/Dashboard';
import ProductsList from './features/admin/pages/Products/ProductsList';
import AddProduct from './features/admin/pages/Products/AddProduct';
import EditProduct from './features/admin/pages/Products/EditProduct';
import Categories from './features/admin/pages/Categories';
import Boxes from './features/admin/pages/Boxes';
import AddBox from './features/admin/pages/Boxes/AddBox'; 
import Orders from './features/admin/pages/Orders';
import OrderDetails from './features/admin/pages/OrderDetails';
import Users from './features/admin/pages/Users';
import Reviews from './features/admin/pages/Reviews';
import Coupons from './features/admin/pages/Coupons';
import Analytics from './features/admin/pages/Analytics';
import Notifications from './features/admin/pages/Notifications';
import Settings from './features/admin/pages/Settings';

const AppLayout = () => {
  const location = useLocation();
  
  const hideHeaderFooter = location.pathname === '/login' || 
                          location.pathname === '/forgot-password' ||
                          location.pathname.startsWith('/admin');
  
  return (
    <div className="App bg-white font-sans text-gray-800 min-h-screen flex flex-col">
      {!hideHeaderFooter && <Header />}
      <main className="flex-grow"> 
        <Routes>
          {/* مسارات الموقع */}
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/new-collection" element={<NewCollectionPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/boxes" element={<BoxesPage />} />
          <Route path="/box/:boxId" element={<BoxDetailPage />} />
          <Route path="/custom-box" element={<CustomBoxPage />} />

          {/* لوحة التحكم */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductsList />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="products/edit/:id" element={<EditProduct />} />
            <Route path="categories" element={<Categories />} />
            <Route path="boxes" element={<Boxes />} />
            <Route path="boxes/add" element={<AddBox />} /> 
            <Route path="boxes/edit/:id" element={<AddBox />} /> 
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderDetails />} />
            <Route path="users" element={<Users />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="coupons" element={<Coupons />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          
          {/* مسار 404 */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-[#f78b9b]">404</h1>
                <p className="text-xl text-gray-600 mt-4">الصفحة غير موجودة</p>
                <a href="/" className="inline-block mt-6 px-6 py-3 bg-[#f78b9b] text-white rounded-xl hover:bg-[#ff9eb0] transition-all">
                  العودة للرئيسية
                </a>
              </div>
            </div>
          } />
        </Routes>
      </main>
      {!hideHeaderFooter && <Footer />}
      <FloatingButtons />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AdminAuthProvider>
          <CombinedAuthProvider>
            <CartProvider>
              <ProductProvider>       
                <BoxProvider>
                  <CategoryProvider>
                    <CustomBoxProvider>
                      <AppLayout />
                    </CustomBoxProvider>
                  </CategoryProvider>
                </BoxProvider>
              </ProductProvider>
            </CartProvider>
          </CombinedAuthProvider>
        </AdminAuthProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;