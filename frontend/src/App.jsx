import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import FamilyAccessPage from './pages/FamilyAccessPage';
import DashboardPage from './pages/DashboardPage';
import AdminPanelPage from './pages/AdminPanelPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FamilyAccessPage />} />
      <Route path="/admin/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/admin" element={<AdminPanelPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
