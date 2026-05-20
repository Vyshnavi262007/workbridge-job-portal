import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { sampleJobs, jobCategories } from '../data/sampleJobs'
import { motion } from 'framer-motion'
import { FaSearch, FaFilter, FaMapMarkerAlt, FaBookmark, FaRegBookmark, FaArrowLeft, FaTimes } from 'react-icons/fa'
import './Jobs.css'

export default function Jobs() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initCat = params.get('category') || ''
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(initCat)
  const [jobType, setJobType] = useState('')
  const [showFilter, setShowFilter] = useState(false)
  const [saved, setSaved] = useState(new Set())

  const toggleSave = (id) => setSaved(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  const filtered = sampleJobs.filter(j => {
    if (search && !j.title.toLowerCase().includes(search.toLowerCase()) && !j.company.toLowerCase().includes(search.toLowerCase())) return false
    if (category && j.category !== category) return false
    if (jobType && j.type !== jobType) return false
    return true
  })

  const types = ['full_time', 'part_time', 'freelance', 'internship', 'contract']

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <div className="jobs-header">
          <h1>{t('jobs.title')}</h1>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowFilter(!showFilter)}>
            <FaFilter /> {t('jobs.filter')}
          </button>
        </div>

        <div className="search-bar mb-md">
          <FaSearch color="var(--text-tertiary)" />
          <input placeholder={t('home.search_placeholder')} value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button onClick={() => setSearch('')}><FaTimes color="var(--text-tertiary)" /></button>}
        </div>

        {showFilter && (
          <motion.div className="filter-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
            <div className="filter-section">
              <h4>Category</h4>
              <div className="filter-chips">
                <button className={`chip ${category === '' ? 'active' : ''}`} onClick={() => setCategory('')}>All</button>
                {jobCategories.map(c => (
                  <button key={c.id} className={`chip ${category === c.id ? 'active' : ''}`} onClick={() => setCategory(c.id)}>{t(c.label)}</button>
                ))}
              </div>
            </div>
            <div className="filter-section">
              <h4>Job Type</h4>
              <div className="filter-chips">
                <button className={`chip ${jobType === '' ? 'active' : ''}`} onClick={() => setJobType('')}>All</button>
                {types.map(tp => (
                  <button key={tp} className={`chip ${jobType === tp ? 'active' : ''}`} onClick={() => setJobType(tp)}>{t(`jobs.${tp}`)}</button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <p className="text-sm text-secondary mb-md">{filtered.length} jobs found</p>

        <div className="stagger">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>{t('jobs.no_jobs')}</h3>
              <p>{t('jobs.try_different')}</p>
            </div>
          ) : filtered.map(job => (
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
                <button className="btn btn-icon" onClick={e => { e.stopPropagation(); toggleSave(job.id) }}>
                  {saved.has(job.id) ? <FaBookmark color="var(--primary)" /> : <FaRegBookmark />}
                </button>
              </div>
              <div className="job-card-tags">
                <span className="badge badge-primary">{t(`jobs.${job.type}`)}</span>
                {job.remote && <span className="badge badge-success">{t('jobs.remote')}</span>}
                {job.urgent && <span className="badge badge-danger">Urgent</span>}
                {job.verified && <span className="badge badge-info">✓ Verified</span>}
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
