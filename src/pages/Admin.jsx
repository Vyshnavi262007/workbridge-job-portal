import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { sampleJobs } from '../data/sampleJobs'
import { sampleUsers } from '../data/sampleUsers'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaUsers, FaBriefcase, FaFlag, FaChartBar, FaBan, FaTrash, FaCheck, FaExclamationTriangle } from 'react-icons/fa'

export default function Admin() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [tab, setTab] = useState('overview')

  const stats = [
    { label: t('admin.users'), value: sampleUsers.length, icon: FaUsers, color: '#6C5CE7' },
    { label: t('admin.jobs_posted'), value: sampleJobs.length, icon: FaBriefcase, color: '#00b894' },
    { label: t('admin.reports'), value: 3, icon: FaFlag, color: '#ff7675' },
    { label: 'Revenue', value: '₹2.4L', icon: FaChartBar, color: '#fdcb6e' },
  ]

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate('/home')}><FaArrowLeft /></button>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{t('admin.title')}</h1>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          {stats.map((s, i) => (
            <motion.div key={i} className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              style={{ textAlign: 'center', padding: 20 }}>
              <s.icon size={24} color={s.color} />
              <div style={{ fontSize: '1.5rem', fontWeight: 800, margin: '8px 0 4px' }}>{s.value}</div>
              <div className="text-xs text-secondary">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tabs" style={{ marginBottom: 20 }}>
          {['overview', 'users', 'jobs', 'reports'].map(tb => (
            <button key={tb} className={`tab-btn ${tab === tb ? 'active' : ''}`} onClick={() => setTab(tb)}>
              {tb.charAt(0).toUpperCase() + tb.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: 12 }}>📊 {t('admin.analytics')}</h3>
            <div className="card" style={{ padding: 20, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span className="text-sm text-secondary">Daily Signups</span><span style={{ fontWeight: 700 }}>+24</span>
              </div>
              <div style={{ height: 8, background: 'var(--bg-tertiary)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '72%', background: 'var(--gradient-primary)', borderRadius: 4 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
                <span className="text-sm text-secondary">Jobs This Week</span><span style={{ fontWeight: 700 }}>+156</span>
              </div>
              <div style={{ height: 8, background: 'var(--bg-tertiary)', borderRadius: 4, overflow: 'hidden', marginTop: 8 }}>
                <div style={{ height: '100%', width: '85%', background: 'var(--gradient-secondary)', borderRadius: 4 }} />
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div>
            {sampleUsers.map(u => (
              <div key={u.id} className="card" style={{ marginBottom: 8, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar avatar-sm">{u.name.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{u.name}</h4>
                  <p className="text-xs text-secondary">{u.role} • {u.email}</p>
                </div>
                <span className={`badge ${u.verified ? 'badge-success' : 'badge-warning'}`}>{u.verified ? 'Verified' : 'Pending'}</span>
                <button className="btn btn-icon btn-sm" title="Ban"><FaBan color="var(--danger)" /></button>
              </div>
            ))}
          </div>
        )}

        {tab === 'jobs' && (
          <div>
            {sampleJobs.slice(0, 8).map(j => (
              <div key={j.id} className="card" style={{ marginBottom: 8, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{j.title}</h4>
                  <p className="text-xs text-secondary">{j.company} • {j.applicants} applicants</p>
                </div>
                <span className={`badge ${j.verified ? 'badge-success' : 'badge-warning'}`}>{j.verified ? 'Approved' : 'Review'}</span>
                {!j.verified && <button className="btn btn-icon btn-sm" title="Approve"><FaCheck color="var(--success)" /></button>}
                <button className="btn btn-icon btn-sm" title="Remove"><FaTrash color="var(--danger)" /></button>
              </div>
            ))}
          </div>
        )}

        {tab === 'reports' && (
          <div>
            {[
              { user: 'User123', job: 'Fake Job Post #42', reason: 'Suspicious job posting', status: 'pending' },
              { user: 'John Doe', job: 'Data Entry Work', reason: 'Asking for money upfront', status: 'pending' },
              { user: 'Anonymous', job: 'Driver Job', reason: 'Wrong contact information', status: 'resolved' },
            ].map((r, i) => (
              <div key={i} className="card" style={{ marginBottom: 8, padding: 14, borderLeft: r.status === 'pending' ? '3px solid var(--danger)' : '3px solid var(--success)' }}>
                <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}><FaExclamationTriangle color="var(--warning)" /> {r.reason}</h4>
                  <span className={`badge ${r.status === 'pending' ? 'badge-danger' : 'badge-success'}`}>{r.status}</span>
                </div>
                <p className="text-xs text-secondary" style={{ marginTop: 4 }}>Job: {r.job} • Reported by: {r.user}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
