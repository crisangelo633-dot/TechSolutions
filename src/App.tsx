import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { InventoryProvider } from './context/InventoryContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { Catalog } from './pages/Catalog';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Settings } from './pages/Settings';
import { ProtectedRoute } from './components/Layout/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <InventoryProvider>
            <CartProvider>
              <BrowserRouter>
                <Routes>
                  <Route path="/login" element={<Login />} />

                  <Route path="/" element={<ProtectedRoute />}>
                    <Route path="/" element={<Layout />}>
                      <Route element={<ProtectedRoute requiredResource="dashboard-financials" />}>
                        <Route index element={<Dashboard />} />
                        <Route path="settings" element={<Settings />} />
                      </Route>
                      <Route path="products" element={<Catalog />} />
                      <Route path="cart" element={<Checkout />} />
                    </Route>
                  </Route>
                </Routes>
              </BrowserRouter>
            </CartProvider>
          </InventoryProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
