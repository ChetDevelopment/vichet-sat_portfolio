export const personalInfo = {
  name: 'SAT VICHET',
  title: 'Full-Stack Web Developer',
  location: 'Phnom Penh, Cambodia',
  email: 'satvichet@example.com',
  phone: '+855 12 345 678',
  bio: `Motivated Web Developer student with experience building full-stack applications using Laravel, Vue.js, MySQL, Redis, and REST APIs. Passionate about scalable systems, backend architecture, performance optimization, and user-focused design.`,
  avatar: '/images/avatar.jpg',
};

export const socialLinks = {
  github: 'https://github.com/satvichet',
  linkedin: 'https://linkedin.com/in/satvichet',
  telegram: 'https://t.me/satvichet',
  facebook: 'https://facebook.com/satvichet',
};

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const heroTexts = [
  'Laravel',
  'Vue.js',
  'Next.js',
  'TypeScript',
  'MySQL',
  'Redis',
  'Node.js',
  'Python',
];

export const stats = [
  { label: 'Projects Completed', value: '15+', icon: 'folder' },
  { label: 'Technologies Learned', value: '20+', icon: 'code' },
  { label: 'Team Collaborations', value: '10+', icon: 'users' },
  { label: 'Years Learning', value: '3+', icon: 'clock' },
];

export const skills = {
  frontend: [
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 90 },
    { name: 'JavaScript', level: 88 },
    { name: 'TypeScript', level: 82 },
    { name: 'Vue.js', level: 85 },
    { name: 'React', level: 75 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Bootstrap', level: 85 },
  ],
  backend: [
    { name: 'PHP', level: 88 },
    { name: 'Laravel', level: 85 },
    { name: 'Node.js', level: 78 },
    { name: 'Python', level: 72 },
    { name: 'REST APIs', level: 85 },
  ],
  database: [
    { name: 'MySQL', level: 88 },
    { name: 'Redis', level: 80 },
    { name: 'Docker', level: 70 },
    { name: 'AWS', level: 65 },
    { name: 'Git', level: 90 },
    { name: 'GitHub', level: 92 },
  ],
  design: [
    { name: 'Figma', level: 80 },
    { name: 'Canva', level: 85 },
    { name: 'UI/UX Design', level: 78 },
    { name: 'Jira', level: 75 },
    { name: 'Agile & Scrum', level: 80 },
  ],
};

export const projects = [
  {
    title: 'Attendance Management System',
    description: 'A comprehensive attendance tracking system with face recognition, ID card scanning, and real-time notifications.',
    longDescription: 'Built a full-stack attendance management solution featuring advanced face recognition technology, ID card scanning capabilities, and automated Telegram notifications. The system implements role-based authentication, Redis caching for optimal performance, and a robust REST API architecture.',
    image: '/images/projects/attendance.jpg',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Redis', 'REST API'],
    features: [
      'Attendance tracking with real-time updates',
      'Face recognition integration',
      'ID card scanning functionality',
      'Telegram notifications',
      'Role-based authentication',
      'Redis caching for performance',
      'REST API architecture',
    ],
    role: 'Full-Stack Developer & Scrum Master',
    github: 'https://github.com/satvichet/attendance-system',
    live: '#',
    featured: true,
  },
  {
    title: 'Inventory Management System',
    description: 'A dynamic inventory management dashboard with real-time product tracking and advanced search capabilities.',
    longDescription: 'Developed the frontend for a comprehensive inventory management system featuring a responsive product dashboard, advanced search and filtering, dynamic UI components, and real-time data updates.',
    image: '/images/projects/inventory.jpg',
    technologies: ['Vue.js', 'Tailwind CSS', 'REST API', 'JavaScript'],
    features: [
      'Product dashboard with analytics',
      'Advanced search & filtering',
      'Dynamic UI components',
      'Fully responsive design',
      'Real-time data updates',
    ],
    role: 'Frontend Developer',
    github: 'https://github.com/satvichet/inventory-system',
    live: '#',
    featured: true,
  },
  {
    title: 'Library Management System',
    description: 'A complete library management solution with CRUD operations and secure authentication.',
    longDescription: 'Created a full-stack library management system with comprehensive CRUD operations, secure user authentication, well-structured database architecture, and a responsive user interface.',
    image: '/images/projects/library.jpg',
    technologies: ['Flask', 'MySQL', 'Python', 'Bootstrap'],
    features: [
      'Complete CRUD operations',
      'Database architecture design',
      'Secure authentication system',
      'Responsive UI design',
    ],
    role: 'Full-Stack Developer',
    github: 'https://github.com/satvichet/library-system',
    live: '#',
    featured: true,
  },
  {
    title: 'Fresh Root Shop Website',
    description: 'A modern, responsive e-commerce website for a fresh produce shop with intuitive navigation.',
    longDescription: 'Designed and developed a responsive e-commerce website for a fresh produce shop, featuring user-friendly navigation, mobile optimization, and a clean modern design that enhances the shopping experience.',
    image: '/images/projects/fresh-root.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    features: [
      'Fully responsive design',
      'User-friendly navigation',
      'Mobile-first optimization',
      'Clean modern design',
    ],
    role: 'Frontend Developer',
    github: 'https://github.com/satvichet/fresh-root-shop',
    live: '#',
    featured: true,
  },
  {
    title: 'Exercise App UX/UI Design',
    description: 'A mobile-first exercise application design with focus on user experience and modern typography.',
    longDescription: 'Collaborated as a UI/UX team member to design a mobile-first exercise application, implementing UX improvements, establishing a typography system, and conducting prototype testing for optimal user experience.',
    image: '/images/projects/exercise-app.jpg',
    technologies: ['Figma', 'UI/UX Design', 'Prototyping'],
    features: [
      'Mobile-first design approach',
      'UX improvements and iterations',
      'Typography system design',
      'Prototype testing and validation',
    ],
    role: 'UI/UX Team Member',
    github: 'https://github.com/satvichet/exercise-app-design',
    live: '#',
    featured: true,
  },
];

export const services = [
  {
    title: 'Full-Stack Web Development',
    description: 'End-to-end web application development using modern technologies and best practices.',
    icon: 'code',
  },
  {
    title: 'Frontend Development',
    description: 'Creating responsive, interactive, and visually stunning user interfaces.',
    icon: 'layout',
  },
  {
    title: 'Backend API Development',
    description: 'Building robust, scalable, and secure REST APIs for modern applications.',
    icon: 'server',
  },
  {
    title: 'UI/UX Design',
    description: 'Designing intuitive and beautiful user experiences with modern design principles.',
    icon: 'palette',
  },
  {
    title: 'Dashboard Development',
    description: 'Creating data-rich dashboards with real-time updates and analytics.',
    icon: 'barChart',
  },
  {
    title: 'Responsive Website Design',
    description: 'Building websites that look perfect on all devices and screen sizes.',
    icon: 'monitor',
  },
  {
    title: 'Portfolio Website Creation',
    description: 'Crafting professional portfolio websites that showcase your work effectively.',
    icon: 'user',
  },
  {
    title: 'Website Optimization',
    description: 'Improving website performance, SEO, and overall user experience.',
    icon: 'zap',
  },
];

export const education = {
  school: 'Passerelles Numériques Cambodia',
  degree: 'Associate Degree in Web Programming',
  period: '2023 – Present',
  location: 'Phnom Penh, Cambodia',
};

export const workshops = [
  {
    title: 'Full Stack Development',
    description: 'Comprehensive training in modern full-stack web development practices.',
    icon: 'layers',
  },
  {
    title: 'Database Administration',
    description: 'Advanced database design, optimization, and management techniques.',
    icon: 'database',
  },
  {
    title: 'Software Quality Assurance',
    description: 'Testing methodologies and quality assurance best practices.',
    icon: 'checkCircle',
  },
  {
    title: 'DevSecOps Engineering',
    description: 'Integrating security into DevOps pipelines and practices.',
    icon: 'shield',
  },
  {
    title: 'Product Ownership',
    description: 'Agile product management and stakeholder communication.',
    icon: 'briefcase',
  },
  {
    title: 'UX/UI Design',
    description: 'User-centered design principles and modern interface design.',
    icon: 'penTool',
  },
];

export const softSkills = [
  'Communication',
  'Leadership',
  'Teamwork',
  'Adaptability',
  'Problem Solving',
  'Time Management',
  'Fast Learning',
];

export const testimonials = [
  {
    name: 'Sokha Chen',
    position: 'Senior Developer',
    company: 'Tech Solutions Cambodia',
    content: 'Vichet is an exceptional developer with a keen eye for detail. His ability to understand complex requirements and deliver high-quality code is impressive.',
    avatar: '/images/testimonials/sokha.jpg',
    rating: 5,
  },
  {
    name: 'Dara Kim',
    position: 'Project Manager',
    company: 'Digital Innovations',
    content: 'Working with Vichet was a pleasure. He consistently delivered on time, communicated effectively, and brought creative solutions to our project challenges.',
    avatar: '/images/testimonials/dara.jpg',
    rating: 5,
  },
  {
    name: 'Meylinth Sorn',
    position: 'Team Lead',
    company: 'StartUp Hub',
    content: 'Vichet\'s technical skills combined with his collaborative approach make him an invaluable team member. Highly recommended for any development project.',
    avatar: '/images/testimonials/meylinth.jpg',
    rating: 5,
  },
];

export const contactInfo = {
  email: 'satvichet@example.com',
  phone: '+855 12 345 678',
  location: 'Phnom Penh, Cambodia',
  availability: 'Available for internships and freelance projects',
};
