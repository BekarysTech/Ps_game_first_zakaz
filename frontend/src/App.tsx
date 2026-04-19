import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './admin/AdminLayout'
import { AdminLoginPage } from './admin/pages/AdminLoginPage'
import { DashboardPage } from './admin/pages/DashboardPage'
import { OrdersPage } from './admin/pages/OrdersPage'
import { SettingsPage } from './admin/pages/SettingsPage'
import { UsersPage } from './admin/pages/UsersPage'
import { RequireAdmin } from './admin/RequireAdmin'
import { ApiLoginPage } from './pages/ApiLoginPage'
import { HomePage } from './pages/HomePage'
import { PollsPage } from './pages/PollsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/polls" element={<PollsPage />} />
        <Route path="/login" element={<ApiLoginPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
