import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';
import HomePage from './pages/HomePage';
import { AnalogSilkDefs } from './components/fx/AnalogSilk';
import LoadingSpinner from './components/ui/LoadingSpinner';
import EnvironmentBackdrop from './components/glass/EnvironmentBackdrop';
import Navbar from './components/layout/Navbar';

// Code-split secondary public & admin routes for fast initial HomePage paint
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const MasterDashboard = lazy(() => import('./pages/admin/MasterDashboard'));
const SecondaryDashboard = lazy(() => import('./pages/admin/SecondaryDashboard'));

function PageFallback() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#05070C] text-[#F3F6FA] gap-3">
      <LoadingSpinner size="lg" label="Loading Dress Catalog page" />
      <span className="ld-mono text-xs tracking-normal text-[#645B51]">
        Opening Catalog...
      </span>
    </div>
  );
}

function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'master_admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/admin/secondary" replace />;
  }

  return children;
}

function AppRoutes() {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  return (
    <>
      {!location.pathname.startsWith('/admin') && <Navbar />}
      <Suspense fallback={<PageFallback />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />

          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/category/:categoryName/:subCategory" element={<CategoryPage />} />

          <Route path="/men" element={<CategoryPage defaultCategory="Men" />} />
          <Route path="/men/:subCategory" element={<CategoryPage defaultCategory="Men" />} />
          <Route path="/women" element={<CategoryPage defaultCategory="Women" />} />
          <Route path="/women/:subCategory" element={<CategoryPage defaultCategory="Women" />} />
          <Route path="/kids" element={<CategoryPage defaultCategory="Kids" />} />
          <Route path="/kids/:subCategory" element={<CategoryPage defaultCategory="Kids" />} />
          <Route path="/unisex" element={<CategoryPage defaultCategory="Unisex" />} />
          <Route path="/unisex/:subCategory" element={<CategoryPage defaultCategory="Unisex" />} />

          <Route path="/product/:id" element={<ProductDetailPage />} />

          <Route
            path="/admin/login"
            element={
              isAuthenticated ? (
                user?.role === 'master_admin' ? (
                  <Navigate to="/admin/dashboard" replace />
                ) : (
                  <Navigate to="/admin/secondary" replace />
                )
              ) : (
                <LoginPage />
              )
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['master_admin']}>
                <MasterDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/secondary"
            element={
              <ProtectedRoute allowedRoles={['secondary_admin', 'master_admin']}>
                <SecondaryDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="lg-ambient-canvas">
        <EnvironmentBackdrop />
        <div className="relative z-10 min-h-screen flex flex-col">
          <AnalogSilkDefs />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: '12px',
                background: 'rgba(13, 18, 32, 0.88)',
                backdropFilter: 'blur(20px)',
                color: '#F3F6FA',
                border: '1px solid rgba(220, 235, 255, 0.14)',
                fontFamily: 'Inter, sans-serif',
              },
            }}
          />
          <AppRoutes />
        </div>
      </div>
    </MotionConfig>
  );
}
