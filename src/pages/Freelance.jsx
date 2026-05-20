import { useTranslation } from 'react-i18next'
import { sampleFreelanceGigs } from '../data/sampleJobs'
import { motion } from 'framer-motion'
import { FaClock, FaFileAlt, FaMoneyBillWave } from 'react-icons/fa'

export default function Freelance() {
  const { t } = useTranslation()
  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 20 }}>{t('freelance.title')}</h1>
        <div className="stagger">
          {sampleFreelanceGigs.map(gig => (
            <div key={gig.id} className="card" style={{ marginBottom: 12 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{gig.title}</h3>
              <p className="text-sm text-secondary" style={{ marginBottom: 12 }}>{gig.description}</p>
              <div className="flex flex-wrap gap-sm" style={{ marginBottom: 12 }}>
                {gig.skills.map(s => <span key={s} className="chip">{s}</span>)}
              </div>
              <div className="flex flex-wrap gap-md text-sm">
                <span className="flex gap-xs" style={{ alignItems: 'center' }}><FaMoneyBillWave color="var(--success)" /> {gig.budget}</span>
                <span className="flex gap-xs" style={{ alignItems: 'center' }}><FaClock color="var(--warning)" /> {gig.deadline}</span>
                <span className="flex gap-xs" style={{ alignItems: 'center' }}><FaFileAlt color="var(--primary)" /> {gig.proposals} {t('freelance.proposals')}</span>
              </div>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>{t('freelance.submit_proposal')}</button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
