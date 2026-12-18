import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import theme from './theme/theme';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import IntroOverlay from './components/intro/IntroOverlay';
import Layout from './components/layout/Layout';
import { RequireUser, RequireAdmin } from './components/common/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import Shop from './pages/Shop';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Backstage from './pages/Backstage';

// App shell: theming, the one-time intro overlay, the two global providers (auth + cart),
// and every route. IntroOverlay sits outside AuthProvider/CartProvider on purpose - it
// doesn't need either and this keeps it from ever blocking the app's own data fetching.
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <IntroOverlay />
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="category/:slug" element={<CategoryPage />} />
                <Route path="product/:id" element={<ProductDetail />} />
                <Route path="cart" element={<Cart />} />
                {/* RequireUser/RequireAdmin only gate the UI - the API re-checks auth itself */}
                <Route
                  path="checkout"
                  element={
                    <RequireUser>
                      <Checkout />
                    </RequireUser>
                  }
                />
                <Route
                  path="orders"
                  element={
                    <RequireUser>
                      <Orders />
                    </RequireUser>
                  }
                />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route
                  path="backstage"
                  element={
                    <RequireAdmin>
                      <Backstage />
                    </RequireAdmin>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
