import { useNavigate, useLocation } from 'react-router-dom'
import { useUser } from '../context/useUser'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language, toggleDarkMode, darkMode, toggleLanguage } = useUser()

  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <nav className="navbar">
      <span className="navbar-brand" onClick={() => navigate('/')}>
        🏙️ NeoVille
      </span>

      <div className="navbar-links">
        <button className={isActive('/')} onClick={() => navigate('/')}>
          🏠 {language === 'fr' ? 'Accueil' : 'Home'}
        </button>
        <button className={isActive('/chat')} onClick={() => navigate('/chat')}>
          💬 Chat
        </button>
        <button className={isActive('/reports')} onClick={() => navigate('/reports')}>
          📋 {language === 'fr' ? 'Signalements' : 'Reports'}
        </button>
        <button className={isActive('/services')} onClick={() => navigate('/services')}>
          🏛️ Services
        </button>
        <button className={isActive('/settings')} onClick={() => navigate('/settings')}>
        ⚙️ {language === 'fr' ? 'Paramètres' : 'Settings'}
        </button>
      </div>

      <div className="navbar-actions">
        <button onClick={toggleLanguage}>
          {language === 'fr' ? '🇬🇧 EN' : '🇫🇷 FR'}
        </button>
        <button onClick={toggleDarkMode}>
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar