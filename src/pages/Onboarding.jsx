import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaMapMarkerAlt, FaUsers, FaGlobeAmericas, FaArrowRight } from 'react-icons/fa'
import './Onboarding.css'

const slides = [
  { icon: FaMapMarkerAlt, color: '#6C5CE7', titleKey: 'onboarding.title1', descKey: 'onboarding.desc1', bg: 'linear-gradient(135deg, #6C5CE7, #a29bfe)' },
  { icon: FaUsers, color: '#00cec9', titleKey: 'onboarding.title2', descKey: 'onboarding.desc2', bg: 'linear-gradient(135deg, #00cec9, #81ecec)' },
  { icon: FaGlobeAmericas, color: '#fd79a8', titleKey: 'onboarding.title3', descKey: 'onboarding.desc3', bg: 'linear-gradient(135deg, #fd79a8, #fab1c4)' },
]

export default function Onboarding() {
  const [current, setCurrent] = useState(0)
  const { t } = useTranslation()
  const navigate = useNavigate()

  const finish = () => { localStorage.setItem('wb-onboarded', '1'); navigate('/login') }
  const next = () => current < 2 ? setCurrent(current + 1) : finish()
  const slide = slides[current]

  return (
    <div className="onboarding">
      <div className="onboarding-bg" style={{ background: slide.bg }} />
      <button className="skip-btn" onClick={finish}>{t('onboarding.skip')}</button>
      <AnimatePresence mode="wait">
        <motion.div key={current} className="onboarding-slide" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.4 }}>
          <div className="onboarding-icon-wrap">
            <div className="onboarding-icon-bg" style={{ background: slide.bg }}>
              <slide.icon size={60} color="white" />
            </div>
          </div>
          <h2>{t(slide.titleKey)}</h2>
          <p>{t(slide.descKey)}</p>
        </motion.div>
      </AnimatePresence>
      <div className="onboarding-footer">
        <div className="dots">
          {slides.map((_, i) => (
            <div key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
          ))}
        </div>
        <button className="btn btn-primary btn-lg onboarding-next" onClick={next}>
          {current === 2 ? t('onboarding.get_started') : t('onboarding.next')}
          <FaArrowRight />
        </button>
      </div>
    </div>
  )
}
