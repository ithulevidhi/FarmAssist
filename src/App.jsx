import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MarketProvider } from './context/MarketContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Storage from './pages/Storage';
import Education from './pages/Education';
import Marketplace from './pages/Marketplace';
import Transactions from './pages/Transactions';
import CropDoctor from './pages/CropDoctor';
import Navbar from './components/Navbar';
import VoiceAssistant from './components/VoiceAssistant';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <MarketProvider>
        <Router>
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />

              {/* Farmer Routes */}
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['farmer']}><Navbar /><Dashboard /></ProtectedRoute>} />
              <Route path="/storage" element={<ProtectedRoute allowedRoles={['farmer']}><Navbar /><Storage /></ProtectedRoute>} />

              {/* Shared/Public Routes */}
              <Route path="/education" element={<><Navbar /><Education /></>} />

              {/* Vendor Routes */}
              <Route path="/marketplace" element={<ProtectedRoute allowedRoles={['vendor', 'farmer']}><Navbar /><Marketplace /></ProtectedRoute>} />
              <Route path="/transactions" element={<ProtectedRoute allowedRoles={['vendor', 'farmer']}><Navbar /><Transactions /></ProtectedRoute>} />
              <Route path="/doctor" element={<ProtectedRoute allowedRoles={['vendor', 'farmer']}><Navbar /><CropDoctor /></ProtectedRoute>} />
            </Routes>
            <VoiceAssistant />
          </div>
        </Router>
      </MarketProvider>
    </AuthProvider>
  );
}

export default App;
