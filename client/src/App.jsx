import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from './components/layout/PublicLayout';

// Lazy Load Routes for Code Splitting (Reduces main bundle by ~800kb)
const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const AdminLogin = React.lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
const ServiceAdd = React.lazy(() => import('./pages/ServiceAdd'));
const ServiceEdit = React.lazy(() => import('./pages/ServiceEdit'));

// Minimal, ultra-light loading skeleton for route transitions
const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center bg-white min-h-dvh w-full absolute top-0 left-0 z-50">
    <div className="font-display font-black text-2xl animate-pulse tracking-widest uppercase" style={{ color: '#1A46B8' }}>Accessing Vault...</div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public Routes - Wrapped in Global Layout */}
          <Route element={<PublicLayout />}>
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/" element={<Navigate to="/services/founders" replace />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/services/new" element={<ProtectedRoute><ServiceAdd /></ProtectedRoute>} />
          <Route path="/admin/services/:id/edit" element={<ProtectedRoute><ServiceEdit /></ProtectedRoute>} />

          {/* 404 Route */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-white">
              <div className="text-center">
                <div className="text-8xl mb-4 text-[#1A46B8]">✦</div>
                <h2 className="text-3xl font-bold text-[#0A0A0A] mb-2">Page Not Found</h2>
                <a href="/" className="text-[#1A46B8] underline">Go Home</a>
              </div>
            </div>
          } />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
