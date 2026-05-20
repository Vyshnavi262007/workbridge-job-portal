import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { sampleMessages } from '../data/sampleUsers'
import { motion } from 'framer-motion'
import { FaPaperPlane, FaArrowLeft } from 'react-icons/fa'
import './Messages.css'

export default function Messages() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [selectedConv, setSelectedConv] = useState(null)
  const [newMsg, setNewMsg] = useState('')
  const [msgs, setMsgs] = useState(sampleMessages)

  const sendMessage = () => {
    if (!newMsg.trim() || !selectedConv) return
    const updated = msgs.map(c => c.id === selectedConv.id ? {
      ...c,
      messages: [...c.messages, { sender: user.id, text: newMsg, time: new Date().toISOString() }],
      lastMessage: newMsg,
      lastMessageTime: new Date().toISOString()
    } : c)
    setMsgs(updated)
    setSelectedConv(updated.find(c => c.id === selectedConv.id))
    setNewMsg('')
  }

  if (selectedConv) {
    const otherName = selectedConv.participantNames.find(n => n !== user?.name) || 'User'
    return (
      <motion.div className="page chat-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="chat-header">
          <button className="btn btn-icon" onClick={() => setSelectedConv(null)}><FaArrowLeft /></button>
          <div className="avatar avatar-sm">{otherName.charAt(0)}</div>
          <div>
            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 700 }}>{otherName}</h3>
            <span className="text-xs text-secondary">Online</span>
          </div>
        </div>
        <div className="chat-messages">
          {selectedConv.messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.sender === user?.id ? 'sent' : 'received'}`}>
              <p>{m.text}</p>
              <span className="chat-time">{new Date(m.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          ))}
        </div>
        <div className="chat-input-bar">
          <input className="input" placeholder={t('messages.type_message')} value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} />
          <button className="btn btn-primary btn-icon" onClick={sendMessage}><FaPaperPlane /></button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div className="page page-enter" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-content">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 20 }}>{t('messages.title')}</h1>
        {msgs.length === 0 ? (
          <div className="empty-state"><div className="icon">💬</div><h3>{t('messages.no_messages')}</h3></div>
        ) : (
          <div className="stagger">
            {msgs.map(conv => {
              const otherName = conv.participantNames.find(n => n !== user?.name) || 'User'
              return (
                <div key={conv.id} className="conv-item" onClick={() => setSelectedConv(conv)}>
                  <div className="avatar">{otherName.charAt(0)}</div>
                  <div className="conv-info">
                    <div className="conv-top">
                      <h4>{otherName}</h4>
                      <span className="text-xs text-secondary">{new Date(conv.lastMessageTime).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-secondary truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && <span className="unread-badge">{conv.unread}</span>}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </motion.div>
  )
}
