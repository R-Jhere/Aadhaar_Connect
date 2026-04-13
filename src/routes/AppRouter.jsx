import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/constants';
import PrivateRoute from './PrivateRoute';
import RootLayout from '@/components/layout/RootLayout';

// Lazy-loaded pages
const Home = lazy(() => import('@/pages/Home'));
const Login = lazy(() => import('@/pages/Auth/Login'));
const Register = lazy(() => import('@/pages/Auth/Register'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const AppRouter = () => (
  <BrowserRouter>
    <Suspense fallback={<div className="page-loader">Loading…</div>}>
      <Routes>
        <Route element={<RootLayout />}>
          {/* Public routes */}
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.AUTH.LOGIN} element={<Login />} />
          <Route path={ROUTES.AUTH.REGISTER} element={<Register />} />

          {/* Protected routes */}
          <Route element={<PrivateRoute />}>
            <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default AppRouter;
