import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { motion } from 'framer-motion'
import { FaGoogle, FaMobileAlt, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import './Auth.css'

export default function Login() {
  const { t } = useTranslation()
  const { login, loginAsDemo } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      login({ name: email.split('@')[0], email, role: 'seeker', location: 'Hyderabad, India', skills: ['General'], language: 'en', verified: true })
      navigate('/home')
    }, 800)
  }

  const demoLogin = (role) => {
    setLoading(true)
    setTimeout(() => { loginAsDemo(role); navigate(role === 'admin' ? '/admin' : '/home') }, 500)
  }

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb orb-1" /><div className="auth-orb orb-2" />
      </div>
      <motion.div className="auth-container" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="auth-header">
          <div className="auth-logo">
            <div className="logo-mini">W</div>
          </div>
          <h1>{t('auth.welcome_back')}</h1>
          <p>{t('auth.login_subtitle')}</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <div className="input-icon">
              <FaEnvelope className="icon" />
              <input className="input" type="email" placeholder={t('auth.email')} value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>
          <div className="input-group">
            <div className="input-icon">
              <FaLock className="icon" />
              <input className="input" type={showPass ? 'text' : 'password'} placeholder={t('auth.password')} value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
          <div className="auth-forgot">
            <a href="#">{t('auth.forgot_password')}</a>
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
            {loading ? <div className="spinner" /> : t('auth.login')}
          </button>
        </form>

        <div className="divider-text">{t('auth.or_continue')}</div>

        <div className="social-buttons">
          <button className="btn btn-secondary social-btn" onClick={() => demoLogin('seeker')}>
            <FaGoogle /> {t('auth.google')}
          </button>
          <button className="btn btn-secondary social-btn" onClick={() => demoLogin('seeker')}>
            <FaMobileAlt /> {t('auth.phone_otp')}
          </button>
        </div>

        <div className="demo-buttons">
          <p className="text-sm text-secondary">{t('auth.demo_login')}</p>
          <div className="flex gap-sm" style={{ justifyContent: 'center' }}>
            <button className="chip active" onClick={() => demoLogin('seeker')}>👤 Job Seeker</button>
            <button className="chip" onClick={() => demoLogin('employer')}>🏢 Employer</button>
            <button className="chip" onClick={() => demoLogin('admin')}>⚙️ Admin</button>
          </div>
        </div>

        <p className="auth-switch">
          {t('auth.no_account')} <Link to="/signup">{t('auth.signup')}</Link>
        </p>
      </motion.div>
    </div>
  )
}
