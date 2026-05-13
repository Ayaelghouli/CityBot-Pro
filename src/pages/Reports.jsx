import { useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/useUser'
import { reportsReducer, initialReportsState } from '../reducers/reportsReducer'
import mockData from '../data/citybot_mock_api.json'

function Reports() {
  const { language } = useUser()
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(reportsReducer, initialReportsState)
  const t = mockData.i18n[language]

  const [form, setForm] = useState({
    type: '',
    description: '',
    location: ''
  })

  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.type) newErrors.type = t.error_empty
    if (!form.description) newErrors.description = t.error_empty
    if (!form.location) newErrors.location = t.error_empty
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return

    dispatch({ type: 'SET_LOADING', payload: true })

    setTimeout(() => {
      const newReport = {
        id: Date.now(),
        ...form,
        date: new Date().toLocaleDateString(),
        status: '📋 En cours'
      }
      dispatch({ type: 'ADD_REPORT', payload: newReport })
      dispatch({ type: 'SET_LOADING', payload: false })
      setForm({ type: '', description: '', location: '' })

      setTimeout(() => dispatch({ type: 'RESET_SUCCESS' }), 3000)
    }, mockData.simulationConfig.reportSubmitDelay)
  }

  return (
    <div className="page reports">
      <div className="page-header">
        <button className="header-btn" onClick={() => navigate('/')}>← Retour</button>
        <h2>📋 {t.report_title}</h2>
      </div>

      {state.success && (
        <div className="toast success">✅ {t.success}</div>
      )}

      <div className="report-form">
        <div className="form-group">
          <label>Type de problème</label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="">-- Choisir --</option>
            {mockData.reportTypes.map((rt) => (
              <option key={rt.id} value={rt.label}>{rt.label}</option>
            ))}
          </select>
          {errors.type && <span className="error">{errors.type}</span>}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Décrivez le problème..."
            rows={4}
          />
          {errors.description && <span className="error">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label>Localisation</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Ex: Rue de la République, NeoVille"
          />
          {errors.location && <span className="error">{errors.location}</span>}
        </div>

        <button
          className="main-btn"
          onClick={handleSubmit}
          disabled={state.isLoading}
        >
          {state.isLoading ? '⏳ Envoi...' : t.report_submit}
        </button>
      </div>

      {state.reports.length > 0 && (
        <div className="reports-list">
          <h3>📁 Historique des signalements</h3>
          {state.reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <strong>{report.type}</strong>
                <span>{report.status}</span>
              </div>
              <p>{report.description}</p>
              <small>📍 {report.location} — {report.date}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Reports