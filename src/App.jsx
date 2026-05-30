import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import RpDemoPage from './pages/RpDemoPage';
import LoginPage from './pages/LoginPage';
import OtpPage from './pages/OtpPage';
import ConsentPage from './pages/ConsentPage';
import SuccessPage from './pages/SuccessPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import SecurityPage from './pages/SecurityPage';
import AuditLogPage from './pages/AuditLogPage';
import DeveloperPortalPage from './pages/DeveloperPortalPage';

function AnimatedRoutes() {
  const location = useLocation();

  const pageVariants = {
    initial: { opacity: 0, scale: 0.98, filter: 'blur(10px)' },
    in: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    out: { opacity: 0, scale: 1.02, filter: 'blur(10px)' }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  };

  // Wrap components to animate them smoothly
  const withAnimation = (Component) => (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="absolute inset-0"
    >
      <Component />
    </motion.div>
  );

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* OIDC Auth Flow */}
        <Route path="/" element={withAnimation(RpDemoPage)} />
        <Route path="/login" element={withAnimation(LoginPage)} />
        <Route path="/otp" element={withAnimation(OtpPage)} />
        <Route path="/consent" element={withAnimation(ConsentPage)} />
        <Route path="/success" element={withAnimation(SuccessPage)} />
        <Route path="/callback" element={withAnimation(RpDemoPage)} />

        {/* Dashboard (post-auth) */}
        {/* Note: We don't animate the DashboardLayout itself with absolute inset-0 as it handles its own internal layout,
            unless we wrap it in a div that doesn't break fixed sidebar */}
        <Route path="/dashboard" element={
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             transition={{ duration: 0.4 }}
          >
             <DashboardLayout />
          </motion.div>
        }>
          <Route index element={<DashboardPage />} />
          <Route path="security" element={<SecurityPage />} />
          <Route path="audit" element={<AuditLogPage />} />
          <Route path="developer" element={<DeveloperPortalPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-aadhaar-dark relative overflow-x-hidden">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
