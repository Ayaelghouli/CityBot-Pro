import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/useUser'
import mockData from '../data/citybot_mock_api.json'
import Navbar from '../components/Navbar'

function Home() {
  const { name, language } = useUser()
  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <div className="page home">
        <div className="home-header">
          <h1>🏙️ NeoVille</h1>
          <p className="welcome">
            {language === 'fr'
              ? `Bonjour, ${name} ! Bienvenue sur le portail citoyen.`
              : `Hello, ${name}! Welcome to the citizen portal.`}
          </p>
        </div>

        <div className="services-grid">
          {mockData.services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              onClick={() => navigate(`/services/${service.id}`)}
            >
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              {service.urgence && (
                <span className="urgence">🚨 Urgence</span>
              )}
            </div>
          ))}
        </div>

        <div className="home-actions">
          <button className="main-btn" onClick={() => navigate('/chat')}>
            💬 {language === 'fr' ? 'Parler à NOVA' : 'Talk to NOVA'}
          </button>
          <button className="main-btn" onClick={() => navigate('/reports')}>
            📋 {language === 'fr' ? 'Signaler un problème' : 'Report an issue'}
          </button>
          <button className="main-btn" onClick={() => navigate('/services')}>
            🏛️ {language === 'fr' ? 'Nos services' : 'Our services'}
          </button>
        </div>
      </div>
    </>
  )
}

export default Home