import { useUser } from '../context/useUser'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Settings() {
  const { name, setName, darkMode, toggleDarkMode, language, toggleLanguage } = useUser()
  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <div className="page settings">
        <h2>⚙️ {language === 'fr' ? 'Paramètres' : 'Settings'}</h2>

        <div className="setting-group">
          <label>{language === 'fr' ? 'Nom du citoyen' : 'Citizen name'}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="setting-group">
          <label>{language === 'fr' ? 'Mode sombre' : 'Dark mode'}</label>
          <button onClick={toggleDarkMode}>
            {darkMode ? '☀️ Mode clair' : '🌙 Mode sombre'}
          </button>
        </div>

        <div className="setting-group">
          <label>{language === 'fr' ? 'Langue' : 'Language'}</label>
          <button onClick={toggleLanguage}>
            {language === 'fr' ? '🇬🇧 Switch to English' : '🇫🇷 Passer en Français'}
          </button>
        </div>

        <button className="main-btn" onClick={() => navigate('/')}>
          ← {language === 'fr' ? 'Retour' : 'Back'}
        </button>
      </div>
    </>
  )
}

export default Settings