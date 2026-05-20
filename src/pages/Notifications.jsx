import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { sampleNotifications } from '../data/sampleUsers'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaBriefcase, FaEnvelope, FaBell, FaExclamationTriangle } from 'react-icons/fa'

const iconMap = { application: FaBriefcase, message: FaEnvelope, job: FaBell, alert: FaExclamationTriangle }
const colorMap = { application: '#6C5CE7', message: '#00cec9', job: '#00b894', alert: '#fdcb6e' }

export default function Notifications() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [notifs, setNotifs] = useState(sampleNotifications)

  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, read: true })))

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><FaArrowLeft /></button>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{t('notifications.title')}</h1>
          </div>
          <button className="text-sm" style={{ color: 'var(--primary)', fontWeight: 600 }} onClick={markAllRead}>{t('notifications.mark_read')}</button>
        </div>
        <div className="stagger">
          {notifs.map(n => {
            const Icon = iconMap[n.type] || FaBell
            return (
              <div key={n.id} className="card" style={{ marginBottom: 8, padding: 14, display: 'flex', gap: 12, opacity: n.read ? 0.6 : 1, borderLeft: n.read ? 'none' : `3px solid ${colorMap[n.type]}` }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: `${colorMap[n.type]}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon color={colorMap[n.type]} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{n.title}</h4>
                  <p className="text-sm text-secondary">{n.message}</p>
                  <p className="text-xs text-secondary" style={{ marginTop: 4 }}>{new Date(n.time).toLocaleDateString()}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
