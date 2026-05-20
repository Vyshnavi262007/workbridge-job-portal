import { FaLaptopCode, FaUtensils, FaTruck, FaHardHat, FaBroom, FaCar, FaWrench, FaChalkboardTeacher, FaPenFancy, FaHeartbeat, FaCut, FaBolt, FaFaucet } from 'react-icons/fa'

export const jobCategories = [
  { id: 'it', icon: 'FaLaptopCode', color: '#6C5CE7', label: 'categories.it' },
  { id: 'restaurant', icon: 'FaUtensils', color: '#e17055', label: 'categories.restaurant' },
  { id: 'delivery', icon: 'FaTruck', color: '#00b894', label: 'categories.delivery' },
  { id: 'construction', icon: 'FaHardHat', color: '#fdcb6e', label: 'categories.construction' },
  { id: 'cleaning', icon: 'FaBroom', color: '#74b9ff', label: 'categories.cleaning' },
  { id: 'driver', icon: 'FaCar', color: '#a29bfe', label: 'categories.driver' },
  { id: 'mechanic', icon: 'FaWrench', color: '#636e72', label: 'categories.mechanic' },
  { id: 'teaching', icon: 'FaChalkboardTeacher', color: '#fd79a8', label: 'categories.teaching' },
  { id: 'freelancer', icon: 'FaPenFancy', color: '#00cec9', label: 'categories.freelancer' },
  { id: 'healthcare', icon: 'FaHeartbeat', color: '#ff7675', label: 'categories.healthcare' },
  { id: 'beautician', icon: 'FaCut', color: '#fab1a0', label: 'categories.beautician' },
  { id: 'electrician', icon: 'FaBolt', color: '#ffeaa7', label: 'categories.electrician' },
  { id: 'plumber', icon: 'FaFaucet', color: '#81ecec', label: 'categories.plumber' },
]

export const sampleJobs = [
  {
    id: 'job-1', title: 'Senior React Developer', company: 'TechVista Solutions', companyLogo: null,
    category: 'it', type: 'full_time', salary: '₹8,00,000 - ₹12,00,000/yr',
    salaryMin: 800000, salaryMax: 1200000,
    location: 'Hyderabad, India', remote: true, experience: '3-5 years',
    description: 'We are looking for a skilled React developer to join our growing team. You will be working on cutting-edge web applications serving millions of users.',
    requirements: ['3+ years React.js experience', 'Proficiency in JavaScript/TypeScript', 'Experience with Redux/Context API', 'Knowledge of RESTful APIs', 'Git version control'],
    skills: ['React', 'JavaScript', 'TypeScript', 'Redux', 'Node.js'],
    postedBy: 'user-2', postedAt: '2024-03-15', applicants: 24, urgent: true, verified: true,
    lat: 17.385, lng: 78.4867
  },
  {
    id: 'job-2', title: 'Head Chef - Italian Cuisine', company: 'La Piazza Restaurant', companyLogo: null,
    category: 'restaurant', type: 'full_time', salary: '₹45,000 - ₹65,000/mo',
    salaryMin: 45000, salaryMax: 65000,
    location: 'Bangalore, India', remote: false, experience: '5+ years',
    description: 'Seeking an experienced Head Chef specializing in Italian cuisine to lead our kitchen team at our premium downtown restaurant.',
    requirements: ['5+ years cooking experience', 'Italian cuisine expertise', 'Team leadership', 'Food safety certification', 'Menu planning'],
    skills: ['Italian Cooking', 'Kitchen Management', 'Menu Design'],
    postedBy: 'user-5', postedAt: '2024-03-14', applicants: 8, urgent: true, verified: true,
    lat: 12.9716, lng: 77.5946
  },
  {
    id: 'job-3', title: 'Delivery Partner', company: 'QuickDrop Logistics', companyLogo: null,
    category: 'delivery', type: 'part_time', salary: '₹15,000 - ₹25,000/mo',
    salaryMin: 15000, salaryMax: 25000,
    location: 'Chennai, India', remote: false, experience: '0-1 years',
    description: 'Join our delivery fleet! Flexible hours, daily payouts. Own vehicle preferred.',
    requirements: ['Valid driving license', 'Own two-wheeler', 'Smartphone with GPS', 'Knowledge of city routes'],
    skills: ['Driving', 'Navigation', 'Customer Service'],
    postedBy: 'user-2', postedAt: '2024-03-16', applicants: 45, urgent: false, verified: true,
    lat: 13.0827, lng: 80.2707
  },
  {
    id: 'job-4', title: 'Construction Site Supervisor', company: 'BuildWell Constructions', companyLogo: null,
    category: 'construction', type: 'full_time', salary: '₹35,000 - ₹50,000/mo',
    salaryMin: 35000, salaryMax: 50000,
    location: 'Hyderabad, India', remote: false, experience: '3-5 years',
    description: 'Supervise construction workers and ensure project timelines are met. Safety compliance is critical.',
    requirements: ['Construction experience', 'Team management', 'Safety protocols', 'Basic engineering knowledge'],
    skills: ['Construction', 'Supervision', 'Safety Management'],
    postedBy: 'user-5', postedAt: '2024-03-13', applicants: 12, urgent: false, verified: true,
    lat: 17.4, lng: 78.48
  },
  {
    id: 'job-5', title: 'UI/UX Design Intern', company: 'PixelCraft Studios', companyLogo: null,
    category: 'it', type: 'internship', salary: '₹15,000 - ₹20,000/mo',
    salaryMin: 15000, salaryMax: 20000,
    location: 'Mumbai, India', remote: true, experience: '0-1 years',
    description: 'Great opportunity for design students! Learn from senior designers while working on real projects.',
    requirements: ['Figma/Sketch proficiency', 'Basic understanding of UI/UX', 'Design portfolio', 'Currently pursuing design degree'],
    skills: ['Figma', 'UI Design', 'Prototyping', 'User Research'],
    postedBy: 'user-2', postedAt: '2024-03-16', applicants: 67, urgent: false, verified: true,
    lat: 19.076, lng: 72.8777
  },
  {
    id: 'job-6', title: 'House Cleaning Staff', company: 'CleanHome Services', companyLogo: null,
    category: 'cleaning', type: 'part_time', salary: '₹12,000 - ₹18,000/mo',
    salaryMin: 12000, salaryMax: 18000,
    location: 'Hyderabad, India', remote: false, experience: '1-2 years',
    description: 'Looking for reliable cleaning staff for residential cleaning services across the city.',
    requirements: ['Cleaning experience preferred', 'Punctual and reliable', 'Own transport preferred'],
    skills: ['Cleaning', 'Time Management'],
    postedBy: 'user-5', postedAt: '2024-03-12', applicants: 15, urgent: false, verified: false,
    lat: 17.39, lng: 78.49
  },
  {
    id: 'job-7', title: 'Cab Driver - Ola/Uber', company: 'CityRide Cabs', companyLogo: null,
    category: 'driver', type: 'full_time', salary: '₹20,000 - ₹35,000/mo',
    salaryMin: 20000, salaryMax: 35000,
    location: 'Delhi, India', remote: false, experience: '2+ years',
    description: 'Drive with our fleet of cars. Earn daily with flexible hours. Vehicle provided.',
    requirements: ['Valid commercial driving license', '2+ years driving experience', 'Clean driving record', 'Know city routes'],
    skills: ['Driving', 'Navigation', 'Customer Service'],
    postedBy: 'user-2', postedAt: '2024-03-11', applicants: 30, urgent: true, verified: true,
    lat: 28.6139, lng: 77.209
  },
  {
    id: 'job-8', title: 'Bike Mechanic', company: 'SpeedFix Garage', companyLogo: null,
    category: 'mechanic', type: 'full_time', salary: '₹18,000 - ₹25,000/mo',
    salaryMin: 18000, salaryMax: 25000,
    location: 'Pune, India', remote: false, experience: '2-3 years',
    description: 'Experienced bike mechanic needed for our multi-brand service center.',
    requirements: ['Bike repair experience', 'Knowledge of multiple brands', 'Tools handling', 'Customer interaction'],
    skills: ['Bike Repair', 'Engine Maintenance', 'Diagnostics'],
    postedBy: 'user-5', postedAt: '2024-03-10', applicants: 7, urgent: false, verified: true,
    lat: 18.5204, lng: 73.8567
  },
  {
    id: 'job-9', title: 'Mathematics Teacher', company: 'Bright Future Academy', companyLogo: null,
    category: 'teaching', type: 'full_time', salary: '₹30,000 - ₹45,000/mo',
    salaryMin: 30000, salaryMax: 45000,
    location: 'Hyderabad, India', remote: false, experience: '2+ years',
    description: 'Teach mathematics to classes 8-12. Must have strong subject knowledge and passion for teaching.',
    requirements: ['B.Ed or M.Ed', 'Subject expertise in Mathematics', 'Good communication skills', 'Experience with students'],
    skills: ['Mathematics', 'Teaching', 'Communication'],
    postedBy: 'user-2', postedAt: '2024-03-15', applicants: 18, urgent: false, verified: true,
    lat: 17.38, lng: 78.47
  },
  {
    id: 'job-10', title: 'Freelance Logo Designer', company: 'Various Clients', companyLogo: null,
    category: 'freelancer', type: 'freelance', salary: '₹5,000 - ₹15,000/project',
    salaryMin: 5000, salaryMax: 15000,
    location: 'Remote', remote: true, experience: '1+ years',
    description: 'Create stunning logos for startups and small businesses. Multiple projects available.',
    requirements: ['Adobe Illustrator/Photoshop', 'Strong portfolio', 'Creative mindset', 'Quick turnaround'],
    skills: ['Logo Design', 'Illustrator', 'Branding', 'Photoshop'],
    postedBy: 'user-5', postedAt: '2024-03-16', applicants: 52, urgent: false, verified: false,
    lat: 0, lng: 0
  },
  {
    id: 'job-11', title: 'Nursing Staff', company: 'Apollo Hospital', companyLogo: null,
    category: 'healthcare', type: 'full_time', salary: '₹25,000 - ₹40,000/mo',
    salaryMin: 25000, salaryMax: 40000,
    location: 'Hyderabad, India', remote: false, experience: '1-3 years',
    description: 'Qualified nurses needed for general ward duty. Shift-based work with benefits.',
    requirements: ['B.Sc Nursing', 'Valid nursing registration', 'Hospital experience preferred', 'Night shift willingness'],
    skills: ['Nursing', 'Patient Care', 'Medical Knowledge'],
    postedBy: 'user-2', postedAt: '2024-03-14', applicants: 22, urgent: true, verified: true,
    lat: 17.385, lng: 78.49
  },
  {
    id: 'job-12', title: 'Salon Hair Stylist', company: 'Glamour Beauty Lounge', companyLogo: null,
    category: 'beautician', type: 'full_time', salary: '₹15,000 - ₹30,000/mo',
    salaryMin: 15000, salaryMax: 30000,
    location: 'Bangalore, India', remote: false, experience: '2+ years',
    description: 'Looking for creative hair stylists who can handle modern hairstyles and treatments.',
    requirements: ['Hair styling certification', 'Experience with trending styles', 'Customer service', 'Product knowledge'],
    skills: ['Hair Styling', 'Color Treatment', 'Customer Service'],
    postedBy: 'user-5', postedAt: '2024-03-13', applicants: 11, urgent: false, verified: true,
    lat: 12.97, lng: 77.59
  },
  {
    id: 'job-13', title: 'Electrician - Residential', company: 'PowerFix Electricals', companyLogo: null,
    category: 'electrician', type: 'full_time', salary: '₹20,000 - ₹30,000/mo',
    salaryMin: 20000, salaryMax: 30000,
    location: 'Hyderabad, India', remote: false, experience: '3+ years',
    description: 'Experienced residential electrician for wiring, repair, and installation work across the city.',
    requirements: ['ITI Electrician certificate', 'Residential wiring experience', 'Safety knowledge', 'Own tools preferred'],
    skills: ['Electrical Wiring', 'Repair', 'Installation', 'Safety'],
    postedBy: 'user-2', postedAt: '2024-03-15', applicants: 9, urgent: false, verified: true,
    lat: 17.395, lng: 78.50
  },
  {
    id: 'job-14', title: 'Plumber - Commercial', company: 'AquaFix Plumbing', companyLogo: null,
    category: 'plumber', type: 'full_time', salary: '₹18,000 - ₹28,000/mo',
    salaryMin: 18000, salaryMax: 28000,
    location: 'Chennai, India', remote: false, experience: '2+ years',
    description: 'Commercial plumber needed for office buildings and shopping malls maintenance.',
    requirements: ['Plumbing experience', 'Knowledge of commercial systems', 'Problem solving', 'Physical fitness'],
    skills: ['Plumbing', 'Pipe Fitting', 'Maintenance'],
    postedBy: 'user-5', postedAt: '2024-03-12', applicants: 6, urgent: false, verified: true,
    lat: 13.08, lng: 80.27
  },
  {
    id: 'job-15', title: 'Full Stack Developer', company: 'InnoTech Labs', companyLogo: null,
    category: 'it', type: 'full_time', salary: '₹10,00,000 - ₹15,00,000/yr',
    salaryMin: 1000000, salaryMax: 1500000,
    location: 'Remote', remote: true, experience: '4-6 years',
    description: 'Build scalable web applications using modern technologies. Fully remote position.',
    requirements: ['React/Angular frontend', 'Node.js/Python backend', 'Database design', 'Cloud deployment (AWS/GCP)', 'CI/CD experience'],
    skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
    postedBy: 'user-2', postedAt: '2024-03-16', applicants: 89, urgent: false, verified: true,
    lat: 0, lng: 0
  },
  {
    id: 'job-16', title: 'Restaurant Waiter/Waitress', company: 'Ali Restaurant Chain', companyLogo: null,
    category: 'restaurant', type: 'part_time', salary: '₹10,000 - ₹15,000/mo',
    salaryMin: 10000, salaryMax: 15000,
    location: 'Hyderabad, India', remote: false, experience: '0-1 years',
    description: 'Friendly and energetic waitstaff needed for our busy restaurant. Tips included.',
    requirements: ['Good communication', 'Presentable appearance', 'Basic English', 'Weekend availability'],
    skills: ['Customer Service', 'Communication', 'Teamwork'],
    postedBy: 'user-5', postedAt: '2024-03-16', applicants: 20, urgent: true, verified: true,
    lat: 17.37, lng: 78.48
  },
  {
    id: 'job-17', title: 'Data Entry Operator', company: 'DataPro Solutions', companyLogo: null,
    category: 'it', type: 'part_time', salary: '₹12,000 - ₹18,000/mo',
    salaryMin: 12000, salaryMax: 18000,
    location: 'Hyderabad, India', remote: true, experience: '0-1 years',
    description: 'Simple data entry work. Work from home. Flexible timing. Perfect for students.',
    requirements: ['Basic computer skills', 'Typing speed 30+ WPM', 'Attention to detail', 'Internet connection'],
    skills: ['Typing', 'MS Excel', 'Data Entry'],
    postedBy: 'user-2', postedAt: '2024-03-16', applicants: 150, urgent: false, verified: true,
    lat: 17.385, lng: 78.487
  },
  {
    id: 'job-18', title: 'Security Guard', company: 'ShieldForce Security', companyLogo: null,
    category: 'construction', type: 'full_time', salary: '₹14,000 - ₹20,000/mo',
    salaryMin: 14000, salaryMax: 20000,
    location: 'Mumbai, India', remote: false, experience: '1+ years',
    description: 'Security personnel needed for residential complexes and commercial buildings.',
    requirements: ['Physical fitness', 'Alert and disciplined', 'Basic security training', 'Night shift willingness'],
    skills: ['Security', 'Surveillance', 'Communication'],
    postedBy: 'user-5', postedAt: '2024-03-11', applicants: 35, urgent: true, verified: true,
    lat: 19.076, lng: 72.877
  }
]

export const sampleFreelanceGigs = [
  { id: 'gig-1', title: 'Build a Portfolio Website', budget: '₹15,000 - ₹25,000', deadline: '2 weeks', category: 'it', proposals: 12, skills: ['HTML', 'CSS', 'JavaScript'], description: 'Need a modern portfolio website built from scratch', postedAt: '2024-03-16' },
  { id: 'gig-2', title: 'Logo Design for Startup', budget: '₹5,000 - ₹10,000', deadline: '5 days', category: 'freelancer', proposals: 28, skills: ['Illustrator', 'Branding'], description: 'Create a minimal modern logo for our fintech startup', postedAt: '2024-03-15' },
  { id: 'gig-3', title: 'Translate Documents Hindi to English', budget: '₹3,000 - ₹5,000', deadline: '3 days', category: 'freelancer', proposals: 8, skills: ['Hindi', 'English', 'Translation'], description: 'Translate 20 pages of legal documents from Hindi to English', postedAt: '2024-03-16' },
  { id: 'gig-4', title: 'Social Media Management - 1 Month', budget: '₹20,000 - ₹30,000', deadline: '30 days', category: 'freelancer', proposals: 15, skills: ['Social Media', 'Content Creation', 'Marketing'], description: 'Manage Instagram and Facebook pages for a fashion brand', postedAt: '2024-03-14' },
  { id: 'gig-5', title: 'Mobile App Bug Fixes', budget: '₹10,000 - ₹15,000', deadline: '1 week', category: 'it', proposals: 6, skills: ['React Native', 'Debugging', 'Mobile Dev'], description: 'Fix 5 critical bugs in our React Native e-commerce app', postedAt: '2024-03-16' },
  { id: 'gig-6', title: 'Catering for Corporate Event', budget: '₹50,000 - ₹80,000', deadline: '10 days', category: 'restaurant', proposals: 4, skills: ['Cooking', 'Catering', 'Event Planning'], description: 'Provide lunch catering for 100 people at a corporate event', postedAt: '2024-03-15' },
]
