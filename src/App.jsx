import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import { AnimatePresence } from 'framer-motion'
import BottomNav from './components/BottomNav'
import Splash from './pages/Splash'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import Freelance from './pages/Freelance'
import Nearby from './pages/Nearby'
import Messages from './pages/Messages'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Notifications from './pages/Notifications'
import PostJob from './pages/PostJob'
import Admin from './pages/Admin'
import AIAssistant from './components/AIAssistant'

function App() {
  const { user } = useAuth()
  const location = useLocation()
  const hideNav = ['/', '/onboarding', '/login', '/signup'].includes(location.pathname)

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
          <Route path="/jobs" element={user ? <Jobs /> : <Navigate to="/login" />} />
          <Route path="/jobs/:id" element={user ? <JobDetail /> : <Navigate to="/login" />} />
          <Route path="/freelance" element={user ? <Freelance /> : <Navigate to="/login" />} />
          <Route path="/nearby" element={user ? <Nearby /> : <Navigate to="/login" />} />
          <Route path="/messages" element={user ? <Messages /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
          <Route path="/notifications" element={user ? <Notifications /> : <Navigate to="/login" />} />
          <Route path="/post-job" element={user ? <PostJob /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.role === 'admin' ? <Admin /> : <Navigate to="/home" />} />
        </Routes>
      </AnimatePresence>
      {!hideNav && user && <BottomNav />}
      {!hideNav && user && <AIAssistant />}
    </div>
  )
}

export default App
