import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import IronWise from './pages/IronWise'
import Article from './pages/Article'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ironwise" element={<IronWise />} />
      <Route path="/writing/:slug" element={<Article />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
