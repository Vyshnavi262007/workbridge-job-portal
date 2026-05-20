import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { sampleJobs } from '../data/sampleJobs'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaBookmark, FaRegBookmark, FaMapMarkerAlt, FaClock, FaUsers, FaBriefcase, FaShare, FaCheckCircle } from 'react-icons/fa'
import './JobDetail.css'

export default function JobDetail() {
  const { id } = useParams()
  const { t } = useTranslation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [applied, setApplied] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)

  const job = sampleJobs.find(j => j.id === id)
  if (!job) return <div className="page page-content"><p>Job not found</p></div>

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <div className="detail-header">
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><FaArrowLeft /></button>
          <div className="detail-actions">
            <button className="btn btn-icon btn-secondary" onClick={() => setBookmarked(!bookmarked)}>
              {bookmarked ? <FaBookmark color="var(--primary)" /> : <FaRegBookmark />}
            </button>
            <button className="btn btn-icon btn-secondary"><FaShare /></button>
          </div>
        </div>

        <div className="detail-company">
          <div className="avatar avatar-lg" style={{ background: 'var(--gradient-primary)' }}>
            {job.company.charAt(0)}
          </div>
          <h1>{job.title}</h1>
          <p className="text-secondary">{job.company} {job.verified && <FaCheckCircle color="var(--primary)" />}</p>
        </div>

        <div className="detail-meta">
          <div className="meta-item"><FaMapMarkerAlt /><span>{job.location}</span></div>
          <div className="meta-item"><FaBriefcase /><span>{t(`jobs.${job.type}`)}</span></div>
          <div className="meta-item"><FaClock /><span>{job.experience}</span></div>
          <div className="meta-item"><FaUsers /><span>{job.applicants} {t('jobs.applicants')}</span></div>
        </div>

        <div className="detail-salary">
          <h3>{t('jobs.salary')}</h3>
          <p className="salary-amount">{job.salary}</p>
        </div>

        <div className="detail-section">
          <h3>{t('jobs.description')}</h3>
          <p>{job.description}</p>
        </div>

        <div className="detail-section">
          <h3>{t('jobs.requirements')}</h3>
          <ul className="req-list">
            {job.requirements.map((r, i) => <li key={i}><FaCheckCircle color="var(--success)" /> {r}</li>)}
          </ul>
        </div>

        <div className="detail-section">
          <h3>{t('profile.skills')}</h3>
          <div className="flex flex-wrap gap-sm">
            {job.skills.map(s => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>

        <div className="detail-apply-bar">
          {applied ? (
            <button className="btn btn-success btn-block btn-lg" disabled>
              <FaCheckCircle /> {t('jobs.applied')}
            </button>
          ) : (
            <button className="btn btn-primary btn-block btn-lg" onClick={() => setApplied(true)}>
              {t('jobs.apply_now')}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
