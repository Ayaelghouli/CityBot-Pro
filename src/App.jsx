import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useUser } from './context/useUser'
import Home from './pages/Home'
import Chat from './pages/Chat'
import Reports from './pages/Reports'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

function App() {
  const { darkMode } = useUser()

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App