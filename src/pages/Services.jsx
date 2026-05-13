import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/useUser'
import mockData from '../data/citybot_mock_api.json'

function Services() {
  const { language } = useUser()
  const navigate = useNavigate()
  const [services, setServices] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const t = mockData.i18n[language]

  useEffect(() => {
    const delay = Math.floor(
      Math.random() * (mockData.simulationConfig.fetchDelay.max - mockData.simulationConfig.fetchDelay.min)
    ) + mockData.simulationConfig.fetchDelay.min

    setTimeout(() => {
      try {
        setServices(mockData.services)
        setIsLoading(false)
      } catch {
        setError('Erreur lors du chargement des services.')
        setIsLoading(false)
      }
    }, delay)
  }, [])

  return (
    <div className="page services">
      <div className="page-header">
        <button className="header-btn" onClick={() => navigate('/')}>← Retour</button>
        <h2>🏛️ {t.services_title}</h2>
      </div>

      {isLoading && (
        <div className="skeletons">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-line"></div>
              <div className="skeleton skeleton-line short"></div>
            </div>
          ))}
        </div>
      )}

      {error && <div className="error-msg">❌ {error}</div>}

      {!isLoading && !error && (
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              onClick={() => navigate(`/services/${service.id}`)}
            >
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <div className="service-footer">
                <small>🕐 {service.horaires}</small>
                {service.urgence && <span className="urgence">🚨 Urgence</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Services