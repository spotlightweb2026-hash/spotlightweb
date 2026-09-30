import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from './components/layout/PublicLayout';
import HomePage from './pages/HomePage';

// Lazy Load secondary routes for code splitting
const ServicePage = React.lazy(() => import('./pages/ServicePage'));
const AdminLogin = React.lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));
const ServiceAdd = React.lazy(() => import('./pages/ServiceAdd'));
const ServiceEdit = React.lazy(() => import('./pages/ServiceEdit'));
const BlogPage = React.lazy(() => import('./pages/blog/BlogPage'));
const BlogDetail = React.lazy(() => import('./pages/blog/BlogDetail'));
const BlogAdd = React.lazy(() => import('./pages/BlogAdd'));
const BlogEdit = React.lazy(() => import('./pages/BlogEdit'));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={null}>
        <Routes>
          {/* Public Routes - Wrapped in Global Layout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/services/new" element={<ProtectedRoute><ServiceAdd /></ProtectedRoute>} />
          <Route path="/admin/services/:id/edit" element={<ProtectedRoute><ServiceEdit /></ProtectedRoute>} />
          
          {/* Blog Admin Routes */}
          <Route path="/admin/blog/new" element={<ProtectedRoute><BlogAdd /></ProtectedRoute>} />
          <Route path="/admin/blog/:id/edit" element={<ProtectedRoute><BlogEdit /></ProtectedRoute>} />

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
