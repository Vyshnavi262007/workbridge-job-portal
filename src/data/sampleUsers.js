export const sampleUsers = [
  {
    id: 'user-1',
    name: 'Priya Sharma',
    email: 'priya@demo.com',
    phone: '+91 98765 43210',
    role: 'seeker',
    avatar: null,
    location: 'Hyderabad, India',
    language: 'en',
    skills: ['JavaScript', 'React', 'Node.js', 'Python'],
    experience: '3 years',
    education: 'B.Tech Computer Science',
    resumeUploaded: true,
    verified: true,
    createdAt: '2024-01-15'
  },
  {
    id: 'user-2',
    name: 'Rajesh Kumar',
    email: 'rajesh@demo.com',
    phone: '+91 87654 32109',
    role: 'employer',
    avatar: null,
    location: 'Bangalore, India',
    language: 'en',
    company: 'TechVista Solutions',
    companySize: '50-200',
    industry: 'IT & Software',
    verified: true,
    createdAt: '2024-02-01'
  },
  {
    id: 'user-3',
    name: 'Admin User',
    email: 'admin@workbridge.com',
    role: 'admin',
    avatar: null,
    location: 'Mumbai, India',
    language: 'en',
    verified: true,
    createdAt: '2023-12-01'
  },
  {
    id: 'user-4',
    name: 'Anita Reddy',
    email: 'anita@demo.com',
    role: 'seeker',
    location: 'Chennai, India',
    language: 'ta',
    skills: ['Cooking', 'Restaurant Management', 'Customer Service'],
    experience: '5 years',
    verified: false,
    createdAt: '2024-03-10'
  },
  {
    id: 'user-5',
    name: 'Mohammed Ali',
    email: 'mohammed@demo.com',
    role: 'employer',
    location: 'Hyderabad, India',
    language: 'te',
    company: 'Ali Restaurant Chain',
    industry: 'Restaurant',
    verified: true,
    createdAt: '2024-01-20'
  }
]

export const sampleApplications = [
  { id: 'app-1', jobId: 'job-1', userId: 'user-1', status: 'applied', appliedAt: '2024-03-15', resume: 'priya_resume.pdf' },
  { id: 'app-2', jobId: 'job-3', userId: 'user-1', status: 'shortlisted', appliedAt: '2024-03-14' },
  { id: 'app-3', jobId: 'job-5', userId: 'user-1', status: 'accepted', appliedAt: '2024-03-10' },
  { id: 'app-4', jobId: 'job-2', userId: 'user-4', status: 'applied', appliedAt: '2024-03-16' },
  { id: 'app-5', jobId: 'job-8', userId: 'user-4', status: 'rejected', appliedAt: '2024-03-12' },
]

export const sampleMessages = [
  {
    id: 'conv-1',
    participants: ['user-1', 'user-2'],
    participantNames: ['Priya Sharma', 'Rajesh Kumar'],
    lastMessage: 'When can you start?',
    lastMessageTime: '2024-03-16T10:30:00',
    unread: 2,
    messages: [
      { sender: 'user-2', text: 'Hi Priya, we reviewed your application for the React Developer role.', time: '2024-03-16T10:00:00' },
      { sender: 'user-2', text: 'Your profile looks great! When can you start?', time: '2024-03-16T10:30:00' },
      { sender: 'user-1', text: 'Thank you! I can start within 2 weeks after my notice period.', time: '2024-03-16T11:00:00' },
    ]
  },
  {
    id: 'conv-2',
    participants: ['user-1', 'user-5'],
    participantNames: ['Priya Sharma', 'Mohammed Ali'],
    lastMessage: 'Thank you for applying!',
    lastMessageTime: '2024-03-15T14:20:00',
    unread: 0,
    messages: [
      { sender: 'user-5', text: 'Thank you for applying! We will review your application soon.', time: '2024-03-15T14:20:00' },
    ]
  }
]

export const sampleNotifications = [
  { id: 'n1', type: 'application', title: 'Application Viewed', message: 'TechVista Solutions viewed your application for React Developer', time: '2024-03-16T10:00:00', read: false },
  { id: 'n2', type: 'job', title: 'New Job Match', message: 'A new Full Stack Developer job matches your profile', time: '2024-03-16T09:00:00', read: false },
  { id: 'n3', type: 'message', title: 'New Message', message: 'Rajesh Kumar sent you a message', time: '2024-03-16T10:30:00', read: false },
  { id: 'n4', type: 'alert', title: 'Profile Incomplete', message: 'Complete your profile to get 3x more job matches', time: '2024-03-15T08:00:00', read: true },
  { id: 'n5', type: 'application', title: 'Application Accepted!', message: 'Congratulations! Your application for UI/UX Intern has been accepted', time: '2024-03-14T16:00:00', read: true },
]
