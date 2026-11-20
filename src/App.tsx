import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import IronWise from './pages/IronWise'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ironwise" element={<IronWise />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
