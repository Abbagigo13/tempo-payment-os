import { Navigate, Route, Routes } from 'react-router-dom'
import { Landing } from './landing/Landing'
import DashboardApp from './dashboard/DashboardApp'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app/*" element={<DashboardApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
