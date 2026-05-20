import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Splash.css'

export default function Splash() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(timer); return 100 }
        return p + 2
      })
    }, 40)
    const nav = setTimeout(() => {
      const seen = localStorage.getItem('wb-onboarded')
      const user = localStorage.getItem('wb-user')
      navigate(user ? '/home' : seen ? '/login' : '/onboarding')
    }, 2500)
    return () => { clearInterval(timer); clearTimeout(nav) }
  }, [navigate])

  return (
    <div className="splash">
      <div className="splash-bg">
        <div className="splash-orb orb-1" />
        <div className="splash-orb orb-2" />
        <div className="splash-orb orb-3" />
      </div>
      <motion.div className="splash-content" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
        <motion.div className="splash-logo" animate={{ rotateY: [0, 360] }} transition={{ duration: 2, ease: 'easeInOut' }}>
          <div className="logo-icon">
            <span>W</span>
            <div className="logo-lines">
              <div /><div /><div />
            </div>
          </div>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          Work<span>Bridge</span>
        </motion.h1>
        <motion.p className="splash-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          Jobs for Everyone
        </motion.p>
        <motion.div className="splash-progress" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
