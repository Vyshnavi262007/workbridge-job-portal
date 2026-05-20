import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { FaHome, FaBriefcase, FaPenFancy, FaMapMarkerAlt, FaComments, FaUser } from 'react-icons/fa'
import './BottomNav.css'

export default function BottomNav() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const tabs = [
    { path: '/home', icon: FaHome, label: t('nav.home') },
    { path: '/jobs', icon: FaBriefcase, label: t('nav.jobs') },
    { path: '/freelance', icon: FaPenFancy, label: t('nav.freelance') },
    { path: '/nearby', icon: FaMapMarkerAlt, label: t('nav.nearby') },
    { path: '/messages', icon: FaComments, label: t('nav.messages') },
    { path: '/profile', icon: FaUser, label: t('nav.profile') },
  ]

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => {
        const active = location.pathname === tab.path || location.pathname.startsWith(tab.path + '/')
        return (
          <button
            key={tab.path}
            className={`nav-tab ${active ? 'active' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            <div className="nav-icon-wrap">
              {active && <div className="nav-active-bg" />}
              <tab.icon className="nav-icon" />
            </div>
            <span className="nav-label">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
