import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage, LANGUAGES } from '../contexts/LanguageContext'
import { motion } from 'framer-motion'
import { FaUser, FaEnvelope, FaLock, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'
import './Auth.css'

export default function Signup() {
  const { t } = useTranslation()
  const { signup } = useAuth()
  const { changeLanguage } = useLanguage()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', password: '', role: '', language: 'en', location: '', skills: '' })

  const update = (k, v) => setForm({ ...form, [k]: v })

  const handleSubmit = () => {
    changeLanguage(form.language)
    signup({ ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) })
    navigate('/home')
  }

  return (
    <div className="auth-page">
      <div className="auth-bg"><div className="auth-orb orb-1" /><div className="auth-orb orb-2" /></div>
      <motion.div className="auth-container" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="auth-header">
          <div className="auth-logo"><div className="logo-mini">W</div></div>
          <h1>{t('auth.signup_title')}</h1>
          <p>{t('auth.signup_subtitle')}</p>
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="auth-form">
              <div className="input-icon">
                <FaUser className="icon" />
                <input className="input" placeholder={t('auth.name')} value={form.name} onChange={e => update('name', e.target.value)} />
              </div>
              <div className="input-icon">
                <FaEnvelope className="icon" />
                <input className="input" type="email" placeholder={t('auth.email')} value={form.email} onChange={e => update('email', e.target.value)} />
              </div>
              <div className="input-icon">
                <FaLock className="icon" />
                <input className="input" type="password" placeholder={t('auth.password')} value={form.password} onChange={e => update('password', e.target.value)} />
              </div>
              <button className="btn btn-primary btn-block btn-lg" onClick={() => setStep(2)} disabled={!form.name || !form.email}>
                {t('onboarding.next')} <FaArrowRight />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <p className="text-center mb-md" style={{ fontWeight: 600 }}>{t('auth.select_role')}</p>
            <div className="role-selector">
              <div className={`role-card ${form.role === 'seeker' ? 'selected' : ''}`} onClick={() => update('role', 'seeker')}>
                <div className="role-icon">👤</div>
                <h3>{t('auth.job_seeker')}</h3>
                <p>Find your dream job</p>
              </div>
              <div className={`role-card ${form.role === 'employer' ? 'selected' : ''}`} onClick={() => update('role', 'employer')}>
                <div className="role-icon">🏢</div>
                <h3>{t('auth.employer')}</h3>
                <p>Hire talented people</p>
              </div>
            </div>
            <button className="btn btn-primary btn-block btn-lg mt-md" onClick={() => setStep(3)} disabled={!form.role}>
              {t('onboarding.next')} <FaArrowRight />
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="auth-form">
              <div className="input-group">
                <label>{t('auth.select_language')}</label>
                <select className="input" value={form.language} onChange={e => update('language', e.target.value)}>
                  {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.flag} {l.nativeName}</option>)}
                </select>
              </div>
              <div className="input-icon">
                <FaMapMarkerAlt className="icon" />
                <input className="input" placeholder={t('auth.location')} value={form.location} onChange={e => update('location', e.target.value)} />
              </div>
              <div className="input-group">
                <label>{t('auth.skills')}</label>
                <input className="input" placeholder="e.g. React, Cooking, Driving" value={form.skills} onChange={e => update('skills', e.target.value)} />
              </div>
              <button className="btn btn-primary btn-block btn-lg" onClick={handleSubmit}>
                {t('auth.signup')} <FaArrowRight />
              </button>
            </div>
          </motion.div>
        )}

        <div className="dots" style={{ justifyContent: 'center', margin: '20px 0' }}>
          {[1,2,3].map(s => <div key={s} className={`dot ${s === step ? 'active' : ''}`} />)}
        </div>
        <p className="auth-switch">{t('auth.have_account')} <Link to="/login">{t('auth.login')}</Link></p>
      </motion.div>
    </div>
  )
}
