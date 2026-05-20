import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaRobot, FaTimes, FaPaperPlane, FaBrain, FaFileAlt, FaLightbulb, FaChartLine } from 'react-icons/fa'
import './AIAssistant.css'

const aiResponses = [
  "Based on your profile, I recommend looking into Full Stack Developer roles. Your React and Node.js skills are in high demand! 🚀",
  "I analyzed your resume and found it scores 78/100. Key improvements: Add more quantifiable achievements, include a professional summary, and list relevant certifications.",
  "Here are trending job categories in your area: IT & Software (+32%), Delivery (+28%), Healthcare (+15%). Consider upskilling in cloud technologies for better opportunities.",
  "Your profile matches 12 new job openings today! Top matches: Senior React Developer at TechVista (95% match), Full Stack at InnoTech Labs (88% match).",
  "Career tip: Consider getting AWS or Google Cloud certification. Cloud skills can increase your salary by 25-40% in the current market.",
  "I found 5 freelance gigs matching your skills! Logo design and web development projects are available with budgets ranging ₹5,000-₹25,000.",
]

export default function AIAssistant() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'ai', text: t('ai.chatbot_greeting') }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const chatRef = useRef(null)

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages])

  const send = () => {
    if (!input.trim()) return
    const userMsg = input
    setMessages(prev => [...prev, { from: 'user', text: userMsg }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const response = aiResponses[Math.floor(Math.random() * aiResponses.length)]
      setMessages(prev => [...prev, { from: 'ai', text: response }])
      setTyping(false)
    }, 1200)
  }

  const quickActions = [
    { icon: FaChartLine, label: 'Job Match', prompt: 'Show me my job matches' },
    { icon: FaFileAlt, label: 'Resume Score', prompt: 'Analyze my resume' },
    { icon: FaLightbulb, label: 'Career Tips', prompt: 'Give me career suggestions' },
    { icon: FaBrain, label: 'Trending', prompt: 'What are trending jobs?' },
  ]

  return (
    <>
      <motion.button
        className="ai-fab"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <FaRobot size={24} />
        <span className="ai-fab-pulse" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div className="ai-panel" initial={{ opacity: 0, y: 100, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 100, scale: 0.9 }} transition={{ type: 'spring', damping: 20 }}>
            <div className="ai-header">
              <div className="flex gap-sm" style={{ alignItems: 'center' }}>
                <div className="ai-avatar"><FaRobot /></div>
                <div>
                  <h3>{t('ai.assistant')}</h3>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>Powered by AI</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)}><FaTimes color="white" size={18} /></button>
            </div>

            <div className="ai-quick-actions">
              {quickActions.map((a, i) => (
                <button key={i} className="ai-quick-btn" onClick={() => { setInput(a.prompt); }}>
                  <a.icon size={14} /> {a.label}
                </button>
              ))}
            </div>

            <div className="ai-messages" ref={chatRef}>
              {messages.map((m, i) => (
                <div key={i} className={`ai-msg ${m.from}`}>
                  {m.from === 'ai' && <div className="ai-msg-avatar"><FaRobot size={12} /></div>}
                  <div className="ai-msg-bubble">{m.text}</div>
                </div>
              ))}
              {typing && (
                <div className="ai-msg ai">
                  <div className="ai-msg-avatar"><FaRobot size={12} /></div>
                  <div className="ai-msg-bubble typing">
                    <span /><span /><span />
                  </div>
                </div>
              )}
            </div>

            <div className="ai-input-bar">
              <input placeholder={t('ai.ask_anything')} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} />
              <button className="ai-send-btn" onClick={send}><FaPaperPlane /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
