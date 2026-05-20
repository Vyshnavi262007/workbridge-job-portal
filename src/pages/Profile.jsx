import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { sampleApplications } from '../data/sampleUsers'
import { sampleJobs } from '../data/sampleJobs'
import { motion } from 'framer-motion'
import { FaCog, FaChevronRight, FaFileAlt, FaBookmark, FaClipboardList, FaSignOutAlt, FaCheckCircle, FaUpload, FaShieldAlt } from 'react-icons/fa'

export default function Profile() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const apps = sampleApplications.filter(a => a.userId === user?.id)
  const statusColors = { applied: 'badge-primary', shortlisted: 'badge-warning', accepted: 'badge-success', rejected: 'badge-danger' }

  const handleLogout = () => { logout(); navigate('/login') }

  const menuItems = [
    { icon: FaClipboardList, label: t('profile.applications'), count: apps.length, action: null },
    { icon: FaBookmark, label: t('profile.saved_jobs'), count: 3, action: null },
    { icon: FaFileAlt, label: t('profile.resume'), sub: user?.resumeUploaded ? 'Uploaded ✓' : 'Not uploaded', action: null },
    { icon: FaCog, label: t('profile.settings'), action: () => navigate('/settings') },
  ]

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        {/* Profile Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="avatar avatar-xl" style={{ margin: '0 auto 16px' }}>{user?.name?.charAt(0)?.toUpperCase()}</div>
          <h2 style={{ fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {user?.name} {user?.verified && <FaCheckCircle color="var(--primary)" size={18} />}
          </h2>
          <p className="text-secondary">{user?.email}</p>
          <p className="text-sm text-secondary" style={{ marginTop: 4 }}>{user?.location}</p>
          <span className="badge badge-primary" style={{ marginTop: 8 }}>
            {user?.role === 'employer' ? '🏢 Employer' : user?.role === 'admin' ? '⚙️ Admin' : '👤 Job Seeker'}
          </span>
        </div>

        {/* Stats */}
        {user?.role === 'seeker' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 24 }}>
            {[
              { n: apps.length, l: 'Applied' },
              { n: apps.filter(a => a.status === 'shortlisted').length, l: 'Shortlisted' },
              { n: apps.filter(a => a.status === 'accepted').length, l: 'Accepted' }
            ].map((s, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', padding: 16 }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{s.n}</div>
                <div className="text-xs text-secondary">{s.l}</div>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {user?.skills && user.skills.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{t('profile.skills')}</h3>
            <div className="flex flex-wrap gap-sm">
              {(Array.isArray(user.skills) ? user.skills : []).map(s => <span key={s} className="chip">{s}</span>)}
            </div>
          </div>
        )}

        {/* Resume Upload */}
        {user?.role === 'seeker' && (
          <div className="card" style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
            <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'rgba(108,92,231,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <FaUpload />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontWeight: 600 }}>{t('profile.upload_resume')}</h4>
              <p className="text-xs text-secondary">PDF, DOC up to 5MB</p>
            </div>
            <FaChevronRight color="var(--text-tertiary)" />
          </div>
        )}

        {/* Menu */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
          {menuItems.map((item, i) => (
            <div key={i} className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={item.action}>
              <item.icon color="var(--primary)" />
              <span style={{ flex: 1, fontWeight: 600, fontSize: 'var(--font-sm)' }}>{item.label}</span>
              {item.count !== undefined && <span className="badge badge-primary">{item.count}</span>}
              {item.sub && <span className="text-xs text-secondary">{item.sub}</span>}
              <FaChevronRight color="var(--text-tertiary)" size={12} />
            </div>
          ))}
        </div>

        {/* Admin Link */}
        {user?.role === 'admin' && (
          <button className="btn btn-secondary btn-block" style={{ marginBottom: 12 }} onClick={() => navigate('/admin')}>
            <FaShieldAlt /> Admin Panel
          </button>
        )}

        <button className="btn btn-danger btn-block" onClick={handleLogout}>
          <FaSignOutAlt /> {t('profile.logout')}
        </button>
      </div>
    </motion.div>
  )
}
