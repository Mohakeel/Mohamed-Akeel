// ─────────────────────────────────────────────────────────────
// All editable site content lives here. Change text, links and
// project data in this single file — no need to touch components.
// ─────────────────────────────────────────────────────────────

import avatarImage from '../../Images/A.png'
import certiImage from '../../Images/Certiverify.png'
import luxestepImage from '../../Images/Luxestep.png'
import portfolioImage from '../../Images/Portfolio.png'

export const profile = {
  name: 'Mohamed Akeel',
  title: 'Design • Develop • Deliver',
  roles: ['Full Stack Developer', 'UI Designer', 'React Engineer', 'Problem Solver'],
  intro:
    "Passionate Full-Stack Developer focused on building responsive, scalable, and user-friendly web applications with modern technologies. I enjoy turning ideas into real-world digital experiences.",
  location: 'Based in Colombo, Sri Lanka · Available worldwide (remote)',
  email: 'Akeelmhd8347@gmail.com',
  resumeUrl: '#',
  avatarInitials: 'Akeii',
  avatarImageUrl: avatarImage,
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Mohakeel', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamed-akeel97', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://www.instagram.com/_x__.alvin_/?hl=en', icon: 'instagram' },
  { label: 'Email', href: 'mailto:Akeelmhd8347@gmail.com', icon: 'mail' },
]

export const nav = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
]

export const bio = `I'm Mohamed Akeel, an Information Technology graduate currently pursuing a BSc (Hons) in Information Technology at the University of West London (through ANC Education). I'm passionate about creating modern web applications that combine clean design, intuitive user experiences, and reliable backend functionality.

My journey into technology started with an interest in web design and graphic design, which gradually evolved into full-stack development. Today, I enjoy building responsive, user-focused applications using modern technologies while continuously expanding my knowledge and skills.`

export const skills = {
  Frontend: [
    { name: 'React', level: 92 },
    { name: 'JavaScript / TypeScript', level: 80 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'HTML5 & CSS3', level: 96 },
  ],
  Backend: [
    { name: 'Node.js', level: 85 },
    { name: 'Express', level: 82 },
    { name: 'REST / GraphQL APIs', level: 70 },
  ],
  Database: [
    { name: 'MySQL / PostgreSQL', level: 88 },
    { name: 'MongoDB', level: 78 },
  ],
}

export const education = [
  {
    year: '2025 — 2026',
    title: 'B.Sc. (Hons) in Information Technology',
    place: 'University of West London',
    description:
      'Pursuing a Bachelors degree focused on software engineering, full-stack web development, database systems, and modern IT solutions while strengthening technical and problem-solving skills through practical projects.',
  },
  {
    year: '2023 -2025',
    title: 'HND in Computing',
    place: 'Pearson UK',
    description: 'Completed a Higher National Diploma in Computing, building a strong foundation in programming, web development, database management, software engineering, and IT project development through hands-on learning.',
  },
  {
    year: '2022',
    title: 'G.C.E. Advanced Level — Commerce Stream',
    place: 'Presidente College, Velamboda',
    description: 'Completed Advanced Level studies in the Commerce stream, developing analytical thinking, business knowledge, financial understanding, and communication skills that support both technical and professional growth.',
  },
]

export const experience = [
  {
    year: '2025 — Present',
    title: 'Executive Biller',
    place: 'Legacy Health(Pvt) Ltd',
    description:
      'Responsible for processing medical insurance claims, verifying billing information, and maintaining accurate records while collaborating with internal teams and insurance providers. This role has strengthened my analytical thinking, attention to detail, communication, and problem-solving skills in a fast-paced healthcare environment.',
  },
]

export const projectFilters = ['All', 'Web', 'UI', 'Full Stack']

export const projects = [
  {
    id: 'orbit-dashboard',
    title: 'CertiVerify Platform',
    description:
      'A secure full-stack academic credential verification and recruitment platform with blockchain-inspired certificate verification, role-based dashboards, and JWT authentication.',
    image: certiImage,
    tags: ['HTML/CSS', 'Flask', 'JavaScript', 'SQLite', 'JWT'],
    category: 'Full Stack',
    link: 'https://github.com/Mohakeel/CertiVerify',
  },
  {
    id: 'nova-store',
    title: 'LuxeStep Fashion Marketplace',
    description:
      'A modern full-stack fashion e-commerce platform with product management, authentication, shopping cart, payments, and an advanced admin dashboard.',
    image: luxestepImage,
    tags: ['HTML/CSS', 'JavaScript', 'Node.js', 'Express', 'sqlite', 'JWT'],
    category: 'Web',
    link: 'https://github.com/Mohakeel/LuxeStep-Ecommerce',
  },
  {
    id: 'pulse-design-system',
    title: 'Modern Portfolio UI Design',
    description:
      'Designed a modern, responsive personal portfolio in Figma with a focus on clean layouts, intuitive navigation, reusable components, typography, color systems, and user experience principles.',
    image: portfolioImage,
    tags: ['Figma','UI Design', 'UX Design', 'Wireframing', 'Prototyping'],
    category: 'UI',
    link: 'figma.com/design/Z9L993lLTqkJFU3G4CLpVs/Portfolio-Design',
  },
  {
    id: 'signal-chat',
    title: 'Signal — Realtime Chat App',
    description:
      'A WebSocket-powered messaging app with typing indicators, presence and end-to-end encryption.',
    image:
      'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?q=80&w=1200&auto=format&fit=crop',
    tags: ['React', 'Express', 'Socket.IO'],
    category: 'Full Stack',
    link: '#',
  },
  {
    id: 'atlas-portfolio-cms',
    title: 'Atlas — Portfolio CMS',
    description: 'A drag-and-drop portfolio builder for creatives, with live preview and theme editing.',
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop',
    tags: ['Next.js', 'MySQL', 'Tailwind'],
    category: 'Web',
    link: '#',
  },
  {
    id: 'lumen-ui-kit',
    title: 'Lumen — Dark Mode UI Kit',
    description: 'A 60+ component UI kit exploring glassmorphism and neon-gradient interaction states.',
    image:
      'https://images.unsplash.com/photo-1618788372246-79faff0c3742?q=80&w=1200&auto=format&fit=crop',
    tags: ['Figma', 'CSS', 'Design'],
    category: 'UI',
    link: '#',
  },
]
