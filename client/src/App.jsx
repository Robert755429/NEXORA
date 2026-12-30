import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { ToastProvider } from './contexts/ToastContext.jsx';
import { NotificationProvider } from './contexts/NotificationContext.jsx';
import { useAuth } from './hooks/useAuth.js';
import { ROUTES } from './config/routes.js';

import AppLayout from './layouts/AppLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import ToastContainer from './components/ui/ToastContainer.jsx';

import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage.jsx';

import DashboardPage from './pages/app/DashboardPage.jsx';
import SocialPage from './pages/app/SocialPage.jsx';
import ChatPage from './pages/app/ChatPage.jsx';
import AiCenterPage from './pages/app/AiCenterPage.jsx';
import MarketplacePage from './pages/app/MarketplacePage.jsx';
import ProductDetailPage from './pages/app/ProductDetailPage.jsx';
import ProfilePage from './pages/app/ProfilePage.jsx';
import AdminPage from './pages/app/AdminPage.jsx';
import SettingsPage from './pages/app/SettingsPage.jsx';

import TermsPage from './pages/legal/TermsPage.jsx';
import PrivacyPage from './pages/legal/PrivacyPage.jsx';
import CookiesPage from './pages/legal/CookiesPage.jsx';
import LicensePage from './pages/legal/LicensePage.jsx';
import FaqPage from './pages/legal/FaqPage.jsx';
import ContactPage from './pages/legal/ContactPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  return children;
}

function PrivilegedRoute({ children }) {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  if (!['owner', 'admin', 'moderator'].includes(user?.role)) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }
  return children;
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <NotificationProvider>
          <AuthProvider>
            <BrowserRouter>
              <ToastContainer />
              <Routes>
                <Route element={<AuthLayout />}>
                  <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                  <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
                  <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
                </Route>

                <Route
                  element={
                    <ProtectedRoute>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
                  <Route path={ROUTES.SOCIAL} element={<SocialPage />} />
                  <Route path={ROUTES.CHAT} element={<ChatPage />} />
                  <Route path={ROUTES.AI_CENTER} element={<AiCenterPage />} />
                  <Route path={ROUTES.MARKETPLACE} element={<MarketplacePage />} />
                  <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />
                  <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
                  <Route
                    path={ROUTES.ADMIN}
                    element={
                      <PrivilegedRoute>
                        <AdminPage />
                      </PrivilegedRoute>
                    }
                  />
                  <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
                  <Route path={ROUTES.TERMS} element={<TermsPage />} />
                  <Route path={ROUTES.PRIVACY} element={<PrivacyPage />} />
                  <Route path={ROUTES.COOKIES} element={<CookiesPage />} />
                  <Route path={ROUTES.LICENSE} element={<LicensePage />} />
                  <Route path={ROUTES.FAQ} element={<FaqPage />} />
                  <Route path={ROUTES.CONTACT} element={<ContactPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </NotificationProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
