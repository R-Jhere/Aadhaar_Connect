import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/vid" element={<Vid />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/consent" element={<Consent />} />
        <Route path="/success" element={<Success />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/app-detail" element={<AppDetail />} />
        <Route path="/security" element={<Security />} />
        <Route path="/audit" element={<Audit />} />
        <Route path="/developer" element={<Developer />} />
      </Routes>
    </Router>
  );
}

export default App;
