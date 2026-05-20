import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { sampleJobs, jobCategories } from '../data/sampleJobs'
import { motion } from 'framer-motion'
import { FaSearch, FaMicrophone, FaBell, FaFire, FaStar, FaMapMarkerAlt, FaBookmark, FaRegBookmark, FaLaptopCode, FaUtensils, FaTruck, FaHardHat, FaBroom, FaCar, FaWrench, FaChalkboardTeacher, FaPenFancy, FaHeartbeat, FaCut, FaBolt, FaFaucet, FaPlus } from 'react-icons/fa'
import './Home.css'

const iconMap = { FaLaptopCode, FaUtensils, FaTruck, FaHardHat, FaBroom, FaCar, FaWrench, FaChalkboardTeacher, FaPenFancy, FaHeartbeat, FaCut, FaBolt, FaFaucet }

export default function Home() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState(new Set())

  const toggleSave = (id) => {
    setSaved(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }

  const urgentJobs = sampleJobs.filter(j => j.urgent)
  const recommendedJobs = sampleJobs.slice(0, 6)
  const isEmployer = user?.role === 'employer'

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        {/* Header */}
        <div className="home-header">
          <div className="home-header-left">
            <div className="avatar" onClick={() => navigate('/profile')}>
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <p className="text-sm text-secondary">{t('home.greeting')} 👋</p>
              <h2 className="home-user-name">{user?.name}</h2>
            </div>
          </div>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate('/notifications')}>
            <FaBell />
            <span className="notif-dot" />
          </button>
        </div>

        {/* Search */}
        <div className="search-bar home-search">
          <FaSearch color="var(--text-tertiary)" />
          <input placeholder={t('home.search_placeholder')} value={search} onChange={e => setSearch(e.target.value)} />
          <button className="btn btn-icon" style={{ color: 'var(--primary)' }}><FaMicrophone /></button>
          <button className="search-btn" onClick={() => navigate('/jobs')}>{t('common.search')}</button>
        </div>

        {/* Employer CTA */}
        {isEmployer && (
          <motion.div className="employer-cta" whileHover={{ scale: 1.02 }} onClick={() => navigate('/post-job')}>
            <div className="cta-icon"><FaPlus /></div>
            <div>
              <h3>{t('employer.post_job')}</h3>
              <p className="text-sm text-secondary">Reach thousands of candidates</p>
            </div>
          </motion.div>
        )}

        {/* Categories */}
        <div className="section-header">
          <h2>{t('home.categories')}</h2>
          <button className="view-all" onClick={() => navigate('/jobs')}>{t('home.view_all')}</button>
        </div>
        <div className="categories-scroll">
          {jobCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon]
            return (
              <motion.div key={cat.id} className="category-chip" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/jobs?category=${cat.id}`)} style={{ '--cat-color': cat.color }}>
                <div className="cat-icon-wrap">{Icon && <Icon />}</div>
                <span>{t(cat.label)}</span>
              </motion.div>
            )
          })}
        </div>

        {/* Urgent Hiring */}
        {urgentJobs.length > 0 && (
          <>
            <div className="section-header mt-lg">
              <h2><FaFire color="#ff7675" /> {t('home.urgent')}</h2>
            </div>
            <div className="jobs-scroll">
              {urgentJobs.map(job => (
                <motion.div key={job.id} className="job-card-mini urgent" whileHover={{ y: -4 }} onClick={() => navigate(`/jobs/${job.id}`)}>
                  <div className="badge badge-danger">Urgent</div>
                  <h4>{job.title}</h4>
                  <p className="text-sm text-secondary">{job.company}</p>
                  <p className="job-salary">{job.salary}</p>
                  <div className="job-meta">
                    <span><FaMapMarkerAlt /> {job.location}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* AI Picks */}
        <div className="section-header mt-lg">
          <h2><FaStar color="#fdcb6e" /> {t('home.ai_picks')}</h2>
          <button className="view-all" onClick={() => navigate('/jobs')}>{t('home.view_all')}</button>
        </div>
        <div className="stagger">
          {recommendedJobs.map(job => (
            <motion.div key={job.id} className="job-card" whileHover={{ y: -3 }} onClick={() => navigate(`/jobs/${job.id}`)}>
              <div className="job-card-top">
                <div className="job-company-info">
                  <div className="avatar avatar-sm" style={{ background: jobCategories.find(c => c.id === job.category)?.color || 'var(--primary)' }}>
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="job-title">{job.title}</h4>
                    <p className="text-sm text-secondary">{job.company}</p>
                  </div>
                </div>
                <button className="btn btn-icon" onClick={(e) => { e.stopPropagation(); toggleSave(job.id) }}>
                  {saved.has(job.id) ? <FaBookmark color="var(--primary)" /> : <FaRegBookmark />}
                </button>
              </div>
              <div className="job-card-tags">
                <span className="badge badge-primary">{t(`jobs.${job.type}`)}</span>
                {job.remote && <span className="badge badge-success">{t('jobs.remote')}</span>}
                {job.urgent && <span className="badge badge-danger">Urgent</span>}
              </div>
              <div className="job-card-bottom">
                <span className="job-salary">{job.salary}</span>
                <span className="text-xs text-secondary"><FaMapMarkerAlt /> {job.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
