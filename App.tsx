import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './context/Store';
import { SolutionType } from './types';
import PublicLayout from './components/PublicLayout';
import ScrollToTop from './components/ScrollToTop';
import AdminLayout from './components/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import ShowcasePage from './pages/public/ShowcasePage'; // New Generic Showcase
import Products from './pages/public/Products';
import Blog from './pages/public/Blog';
import CRM from './pages/public/CRM';
import Automation from './pages/public/Automation'; // Keeping the custom automation landing page

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProductManager from './pages/admin/ProductManager';
import ContentManager from './pages/admin/ContentManager';
import PerformanceAI from './pages/admin/PerformanceAI';
import LeadManager from './pages/admin/LeadManager';
import TaskManager from './pages/admin/TaskManager';
import Settings from './pages/admin/Settings';
import InstagramManager from './pages/admin/InstagramManager';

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

            {/* Custom Landing Page for Automation (or use Showcase if preferred, but existing is nice) */}
            <Route path="automation" element={<ShowcasePage
              type={SolutionType.AUTOMATION}
              title="Automação Inteligente"
              subtitle="Transforme ambientes com controle total de iluminação, acesso e segurança."
              heroImage="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1920&q=80"
            />} />

            {/* Nova rota CRM mantida como específica */}
            <Route path="crm" element={<CRM />} />

            {/* Vitrines (Showcases) */}
            <Route path="systems" element={
              <ShowcasePage
                type={SolutionType.SYSTEM}
                title="Sistemas de Gestão"
                subtitle="ERPs e CRMs robustos para escalar a operação da sua empresa."
                heroImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80"
              />
            } />
            <Route path="ai" element={
              <ShowcasePage
                type={SolutionType.AI}
                title="Inteligência Artificial"
                subtitle="Agentes autônomos e análise de dados para decisões mais inteligentes."
                heroImage="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1920&q=80"
              />
            } />
            <Route path="energy" element={
              <ShowcasePage
                type={SolutionType.ENERGY}
                title="Soluções em Energia"
                subtitle="Eficiência energética e geração solar para reduzir custos drasticamente."
                heroImage="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1920&q=80"
              />
            } />
            <Route path="partners" element={
              <ShowcasePage
                type={SolutionType.PARTNER}
                title="Parceiros Homologados"
                subtitle="Uma rede de especialistas prontos para executar seu projeto com excelência."
                heroImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80"
              />
            } />
            <Route path="consulting" element={
              <ShowcasePage
                type={SolutionType.CONSULTING}
                title="Consultoria Estratégica"
                subtitle="Diagnósticos precisos e planos de ação para transformação digital."
                heroImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80"
              />
            } />

            <Route path="products" element={<Products />} />
            <Route path="blog" element={<Blog />} />

            {/* Rota legada redirecionando para systems ou home */}
            <Route path="solutions" element={<Navigate to="/systems" replace />} />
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
            <Route path="solutions" element={<ContentManager type="solutions" />} />
            <Route path="blog" element={<ContentManager type="blog" />} />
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