import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './context/Store';
import { SolutionType } from './types';
import PublicLayout from './components/PublicLayout';
import ScrollToTop from './components/ScrollToTop';
import AdminLayout from './components/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import ShowcasePage from './pages/public/ShowcasePage';
import Products from './pages/public/Products';
import Blog from './pages/public/Blog';
import CRMChatbot from './pages/public/CRMChatbot';
import Automation from './pages/public/Automation';
import PDV from './pages/public/PDV';
import Solutions from './pages/public/Solutions';
import Energy from './pages/public/Energy';
import Shop from './pages/public/ProShop';
import InfiniteShop from './pages/public/InfiniteShop';
import ProProductDetail from './pages/public/ProProductDetail';
import CartPage from './pages/public/CartPage';
import CustomerAccount from './pages/public/CustomerAccount';
import LinksPage from './pages/public/LinksPage';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProductManager from './pages/admin/ProductManager';
import PerformanceAI from './pages/admin/PerformanceAI';
import LeadManager from './pages/admin/LeadManager';
import TaskManager from './pages/admin/TaskManager';
import Settings from './pages/admin/Settings';
import InstagramManager from './pages/admin/InstagramManager';
import StoreManager from './pages/admin/StoreManager';
import BlogManager from './pages/admin/BlogManager';
import SolutionManager from './pages/admin/SolutionManager';
import LinksManager from './pages/admin/LinksManager';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useStore();
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <StoreProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Rotas Públicas */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />

            {/* Unified CRM Chatbot Route */}
            <Route path="crm-chatbot" element={<CRMChatbot />} />
            <Route path="crm" element={<Navigate to="/crm-chatbot" replace />} />
            <Route path="chatbot" element={<Navigate to="/crm-chatbot" replace />} />

            <Route path="pdv" element={<PDV />} />
            <Route path="automacao" element={<Automation />} />
            <Route path="automation" element={<Navigate to="/automacao" replace />} />
            <Route path="energia" element={<Energy />} />
            <Route path="energy" element={<Navigate to="/energia" replace />} />

            <Route path="parceiros" element={
              <ShowcasePage
                type={SolutionType.PARTNER}
                title="Galeria de Parceiros"
                subtitle="Nossa rede de parceiros homologados e especialistas."
                heroImage="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1920&q=80"
              />
            } />
            <Route path="partners" element={<Navigate to="/parceiros" replace />} />

            <Route path="partners" element={<Navigate to="/parceiros" replace />} />

            <Route path="links" element={<LinksPage />} />
            <Route path="indicacoes" element={<Navigate to="/links" replace />} />
            <Route path="blog" element={<Blog />} />

            {/* Store & Cart */}
            <Route path="loja" element={<Shop />} />
            <Route path="store" element={<Navigate to="/loja" replace />} />
            <Route path="produto/:id" element={<ProProductDetail />} />
            <Route path="product/:id" element={<Navigate to="/produto/:id" replace />} />
            <Route path="carrinho" element={<CartPage />} />
            <Route path="cart" element={<Navigate to="/carrinho" replace />} />
            <Route path="conta" element={<CustomerAccount />} />
            <Route path="account" element={<Navigate to="/conta" replace />} />

            {/* Rota legada redirecionando para home */}
            <Route path="solutions" element={<Navigate to="/" replace />} />
            <Route path="systems" element={<Navigate to="/" replace />} />
            <Route path="consulting" element={<Navigate to="/" replace />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="growth" element={<PerformanceAI />} />
            <Route path="leads" element={<LeadManager />} />
            <Route path="tasks" element={<TaskManager />} />
            <Route path="products" element={<ProductManager />} />
            <Route path="links" element={<LinksManager />} />
            <Route path="solutions" element={<SolutionManager />} />
            <Route path="store" element={<StoreManager />} />
            <Route path="blog" element={<BlogManager />} />
            <Route path="instagram" element={<InstagramManager />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </StoreProvider>
  );
}

export default App;