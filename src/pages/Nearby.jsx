import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { sampleJobs } from '../data/sampleJobs'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaSearchLocation } from 'react-icons/fa'

export default function Nearby() {
  const { t } = useTranslation()
  const [radius, setRadius] = useState(10)
  const nearbyJobs = sampleJobs.filter(j => j.lat && j.lat !== 0).slice(0, 8)

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 20 }}>{t('nearby.title')}</h1>
        {/* Map Placeholder */}
        <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)', height: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: 20, border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(108,92,231,0.1), rgba(0,206,201,0.1))' }} />
          <FaSearchLocation size={48} color="var(--primary)" style={{ position: 'relative', zIndex: 1 }} />
          <p style={{ position: 'relative', zIndex: 1, marginTop: 12, fontWeight: 600 }}>Map View</p>
          <p className="text-sm text-secondary" style={{ position: 'relative', zIndex: 1 }}>Connect Google Maps API to enable</p>
          {/* Animated location dots */}
          {[1,2,3,4,5].map(i => (
            <div key={i} className="animate-pulse" style={{
              position: 'absolute',
              width: 12, height: 12,
              background: 'var(--primary)',
              borderRadius: '50%',
              opacity: 0.6,
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${i * 0.3}s`
            }} />
          ))}
        </div>
        <div className="flex gap-md" style={{ alignItems: 'center', marginBottom: 20 }}>
          <label className="text-sm font-bold">{t('nearby.radius')}: {radius} {t('nearby.km')}</label>
          <input type="range" min="1" max="50" value={radius} onChange={e => setRadius(e.target.value)} style={{ flex: 1, accentColor: 'var(--primary)' }} />
        </div>
        <p className="text-sm text-secondary mb-md">{nearbyJobs.length} {t('nearby.jobs_found')}</p>
        <div className="stagger">
          {nearbyJobs.map(job => (
            <div key={job.id} className="card" style={{ marginBottom: 12, padding: 14 }}>
              <div className="flex gap-md" style={{ alignItems: 'center' }}>
                <div className="avatar avatar-sm">{job.company.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 700, fontSize: 'var(--font-md)' }}>{job.title}</h4>
                  <p className="text-sm text-secondary">{job.company}</p>
                </div>
                <span className="badge badge-primary" style={{ fontSize: 11 }}>{job.salary.split('-')[0]}</span>
              </div>
              <div className="text-xs text-secondary" style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                <FaMapMarkerAlt /> {job.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
