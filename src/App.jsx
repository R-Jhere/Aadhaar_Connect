import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Vid from './pages/Vid';
import Otp from './pages/Otp';
import Consent from './pages/Consent';
import Success from './pages/Success';
import Dashboard from './pages/Dashboard';
import AppDetail from './pages/AppDetail';
import Security from './pages/Security';
import Audit from './pages/Audit';
import Developer from './pages/Developer';
import Documentation from './pages/Documentation';
import ApiReference from './pages/ApiReference';
import Status from './pages/Status';

function App() {
  return (
    <Router>
      <Toaster position="bottom-center" toastOptions={{
        className: 'bg-surface-container-high text-on-surface font-body font-medium',
        style: {
          borderRadius: '12px',
          background: '#2A2C29',
          color: '#e1e3de',
        },
      }} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/vid" element={<Vid />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/consent" element={<Consent />} />
        <Route path="/docs" element={<Documentation />} />
        <Route path="/api-reference" element={<ApiReference />} />
        <Route path="/status" element={<Status />} />

        {/* Protected Routes — require authentication */}
        <Route path="/success" element={<ProtectedRoute><Success /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/app-detail" element={<ProtectedRoute><AppDetail /></ProtectedRoute>} />
        <Route path="/security" element={<ProtectedRoute><Security /></ProtectedRoute>} />
        <Route path="/audit" element={<ProtectedRoute><Audit /></ProtectedRoute>} />
        <Route path="/developer" element={<ProtectedRoute><Developer /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
