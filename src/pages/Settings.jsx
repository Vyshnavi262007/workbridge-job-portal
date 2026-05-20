import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../contexts/ThemeContext'
import { useLanguage, LANGUAGES } from '../contexts/LanguageContext'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaGlobe, FaMoon, FaSun, FaBell, FaShieldAlt, FaQuestionCircle, FaInfoCircle, FaChevronRight } from 'react-icons/fa'

export default function Settings() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const { currentLanguage, changeLanguage, languages } = useLanguage()

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><FaArrowLeft /></button>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{t('settings.title')}</h1>
        </div>

        {/* Language */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <FaGlobe color="var(--primary)" />
            <h3 style={{ fontWeight: 700 }}>{t('settings.language')}</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {languages.map(l => (
              <button key={l.code} className={`chip ${currentLanguage.code === l.code ? 'active' : ''}`} style={{ justifyContent: 'flex-start', width: '100%' }}
                onClick={() => changeLanguage(l.code)}>
                {l.flag} {l.nativeName} ({l.name})
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div className="card" style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {theme === 'dark' ? <FaMoon color="var(--primary)" /> : <FaSun color="var(--warning)" />}
            <h3 style={{ fontWeight: 700 }}>{t('settings.dark_mode')}</h3>
          </div>
          <button onClick={toggleTheme} style={{
            width: 52, height: 28, borderRadius: 14, padding: 3,
            background: theme === 'dark' ? 'var(--primary)' : 'var(--border)',
            transition: 'background 0.3s', display: 'flex', alignItems: theme === 'dark' ? 'center' : 'center',
            justifyContent: theme === 'dark' ? 'flex-end' : 'flex-start'
          }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', transition: 'all 0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
          </button>
        </div>

        {/* Other settings */}
        {[
          { icon: FaBell, label: t('settings.notifications') },
          { icon: FaShieldAlt, label: t('settings.privacy') },
          { icon: FaQuestionCircle, label: t('settings.help') },
          { icon: FaInfoCircle, label: `${t('settings.about')} - ${t('settings.version')} 1.0.0` },
        ].map((item, i) => (
          <div key={i} className="card" style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, padding: 14, cursor: 'pointer' }}>
            <item.icon color="var(--text-secondary)" />
            <span style={{ flex: 1, fontWeight: 500 }}>{item.label}</span>
            <FaChevronRight color="var(--text-tertiary)" size={12} />
          </div>
        ))}
      </div>
    </motion.div>
  )
}
