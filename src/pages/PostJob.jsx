import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaMagic, FaCheckCircle } from 'react-icons/fa'
import { jobCategories } from '../data/sampleJobs'

const aiDescriptions = {
  'it': 'We are looking for a talented software professional to join our dynamic team. The ideal candidate will have strong technical skills, problem-solving abilities, and a passion for innovation. You will work on exciting projects using modern technologies and collaborate with cross-functional teams.',
  'restaurant': 'Join our vibrant restaurant team! We seek a dedicated professional with a passion for hospitality and food service. You will ensure excellent dining experiences for our guests while maintaining the highest standards of quality and hygiene.',
  'delivery': 'Become part of our growing delivery network! We need reliable and efficient delivery partners who can ensure timely and safe delivery of packages. Flexible hours with competitive compensation and incentives.',
  'default': 'We are hiring for an exciting role in our organization. The ideal candidate will bring relevant experience, strong work ethic, and excellent communication skills. We offer competitive compensation, growth opportunities, and a supportive work environment.'
}

export default function PostJob() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [posted, setPosted] = useState(false)
  const [form, setForm] = useState({ title: '', company: '', category: 'it', type: 'full_time', salaryMin: '', salaryMax: '', location: '', experience: '', vacancies: '1', description: '', remote: false })

  const update = (k, v) => setForm({ ...form, [k]: v })

  const generateAI = () => {
    const desc = aiDescriptions[form.category] || aiDescriptions.default
    update('description', desc)
  }

  const handlePost = (e) => {
    e.preventDefault()
    setPosted(true)
    setTimeout(() => navigate('/home'), 2000)
  }

  if (posted) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ textAlign: 'center' }}>
          <FaCheckCircle size={80} color="var(--success)" />
          <h2 style={{ marginTop: 20, fontWeight: 800 }}>Job Posted Successfully!</h2>
          <p className="text-secondary">Your job listing is now live</p>
        </motion.div>
      </div>
    )
  }

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <button className="btn btn-icon btn-secondary" onClick={() => navigate(-1)}><FaArrowLeft /></button>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{t('employer.post_job')}</h1>
        </div>

        <form onSubmit={handlePost} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="input-group">
            <label>{t('employer.job_title')}</label>
            <input className="input" placeholder="e.g. Senior React Developer" value={form.title} onChange={e => update('title', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>{t('employer.company')}</label>
            <input className="input" placeholder="e.g. TechVista Solutions" value={form.company} onChange={e => update('company', e.target.value)} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="input-group">
              <label>Category</label>
              <select className="input" value={form.category} onChange={e => update('category', e.target.value)}>
                {jobCategories.map(c => <option key={c.id} value={c.id}>{c.id.charAt(0).toUpperCase() + c.id.slice(1)}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label>{t('jobs.job_type')}</label>
              <select className="input" value={form.type} onChange={e => update('type', e.target.value)}>
                <option value="full_time">Full Time</option>
                <option value="part_time">Part Time</option>
                <option value="freelance">Freelance</option>
                <option value="internship">Internship</option>
                <option value="contract">Contract</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="input-group">
              <label>{t('employer.salary_range')} (Min)</label>
              <input className="input" type="number" placeholder="₹15,000" value={form.salaryMin} onChange={e => update('salaryMin', e.target.value)} />
            </div>
            <div className="input-group">
              <label>{t('employer.salary_range')} (Max)</label>
              <input className="input" type="number" placeholder="₹30,000" value={form.salaryMax} onChange={e => update('salaryMax', e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="input-group">
              <label>{t('jobs.location')}</label>
              <input className="input" placeholder="City, State" value={form.location} onChange={e => update('location', e.target.value)} />
            </div>
            <div className="input-group">
              <label>{t('employer.vacancy_count')}</label>
              <input className="input" type="number" min="1" value={form.vacancies} onChange={e => update('vacancies', e.target.value)} />
            </div>
          </div>
          <div className="input-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" id="remote" checked={form.remote} onChange={e => update('remote', e.target.checked)} style={{ accentColor: 'var(--primary)' }} />
            <label htmlFor="remote">{t('jobs.remote')}</label>
          </div>
          <div className="input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>{t('employer.job_description')}</label>
              <button type="button" className="btn btn-sm" style={{ color: 'var(--primary)' }} onClick={generateAI}>
                <FaMagic /> {t('employer.ai_generate')}
              </button>
            </div>
            <textarea className="input" rows={6} placeholder="Describe the job role, responsibilities, and benefits..." value={form.description} onChange={e => update('description', e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg">{t('employer.publish')}</button>
        </form>
      </div>
    </motion.div>
  )
}
