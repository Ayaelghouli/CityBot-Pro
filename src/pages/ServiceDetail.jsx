import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import mockData from '../data/citybot_mock_api.json'

function ServiceDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [service, setService] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const delay = Math.floor(
      Math.random() * (mockData.simulationConfig.fetchDelay.max - mockData.simulationConfig.fetchDelay.min)
    ) + mockData.simulationConfig.fetchDelay.min

    setTimeout(() => {
      const found = mockData.services.find((s) => s.id === id)
      setService(found || null)
      setIsLoading(false)
    }, delay)
  }, [id])

  if (isLoading) return (
    <div className="page">
      <div className="skeleton-card big">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-line"></div>
        <div className="skeleton skeleton-line"></div>
        <div className="skeleton skeleton-line short"></div>
      </div>
    </div>
  )

  if (!service) return (
    <div className="page not-found">
      <h2>❌ Service introuvable</h2>
      <button className="main-btn" onClick={() => navigate('/services')}>
        ← Retour aux services
      </button>
    </div>
  )

  return (
    <div className="page service-detail">
      <div className="page-header">
        <button className="header-btn" onClick={() => navigate('/services')}>← Retour</button>
        <h2>{service.name}</h2>
      </div>

      <div className="detail-card">
        <p className="description">{service.description}</p>
        <div className="detail-info">
          <div className="info-row">
            <span>🕐</span>
            <div>
              <strong>Horaires</strong>
              <p>{service.horaires}</p>
            </div>
          </div>
          <div className="info-row">
            <span>📧</span>
            <div>
              <strong>Email</strong>
              <p>{service.contact}</p>
            </div>
          </div>
          <div className="info-row">
            <span>📞</span>
            <div>
              <strong>Téléphone</strong>
              <p>{service.telephone}</p>
            </div>
          </div>
          {service.urgence && (
            <div className="urgence-banner">
              🚨 Service d'urgence — disponible 24h/24
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ServiceDetail