import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Page introuvable — NeoVille</p>
      <button className="main-btn" onClick={() => navigate('/')}>
        🏠 Retour à l'accueil
      </button>
    </div>
  )
}

export default NotFound