import React, { useState } from 'react'
import motion from '../utils/motion'

type Project = {
  id: string
  title: string
  desc: string
  tags: string[]
  caseStudy?: {
    problem: string
    contribution: string
    decisions: string
    results: string
  }
  liveUrl?: string
  githubUrl?: string
  walkthroughUrl?: string
}


const PROJECTS: Project[] = [
  {
    id: 'saferide',
    title: 'SafeRide',
    desc: 'A scholar-transport coordination app for South African parents and independent drivers, bringing routes, trip check-ins and fee records together.',
    caseStudy: {
      problem: 'Parents and independent drivers need a shared way to coordinate learner enrollment, trip updates and transport fees.',
      contribution: 'Built parent and driver screens, integrated authentication, and connected enrollment, trip history and fee workflows.',
      decisions: 'Used React and TypeScript for a mobile-first interface, with Supabase Auth and database row-level security to enforce access. Stored ZAR amounts as integer cents.',
      results: 'Implemented connected enrollment, trip history and fee workflows, bringing parent and driver transport records into one application.',
    },
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/noluMolui/SafeRide',
    liveUrl: 'https://saferide-rust.vercel.app/',
  },
  {
    id: 'shelfwise',
    title: 'ShelfWise',
    desc: 'An inventory management platform helping small businesses track products, stock movements and inventory activity.',
    caseStudy: {
      problem: 'Small businesses relying on spreadsheets and handwritten records struggle to keep stock information consistent and accessible.',
      contribution: 'Served as tech lead and backend developer on a collaborative team. Established the Supabase backend and built product catalogue and stock movement features.',
      decisions: 'Used PostgreSQL and row-level security for business-level data isolation. Recorded stock movements as history and prevented outgoing quantities from exceeding available stock.',
      results: 'The deployed MVP connects authentication, product management, stock movements and dashboard flows in one inventory workspace.',
    },
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    githubUrl: 'https://github.com/noluMolui/Shelfwise',
    liveUrl: 'https://shelfwise-psi.vercel.app/',
    walkthroughUrl: 'https://www.loom.com/share/fd06e8fbb5814664956c5623e8c3bb7a',
  },
  {
    id: 'caregrid',
    title: 'CareGrid SA',
    desc: 'A wellbeing and peer-support platform designed for South African healthcare workers, with private check-ins, community discussion and support resources.',
    caseStudy: {
      problem: 'South African healthcare workers face demanding shifts and fragmented access to confidential wellbeing and peer support.',
      contribution: 'Developed application screens and Supabase integration, improved authentication and product workflows, and configured Vercel deployment.',
      decisions: 'Used database row-level security to keep check-ins private. Added PWA support and connection-status feedback for low-connectivity environments.',
      results: 'Delivered core check-in, community and resource workflows, with password recovery and accessibility improvements.',
    },
    tags: ['React', 'TypeScript', 'Supabase', 'PWA'],
    githubUrl: 'https://github.com/noluMolui/Care-Grid-SA',
    liveUrl: 'https://caregridsouthafrica.vercel.app/',
  },
  {
    id: 'noluforge-dashboard',
    title: 'NoluForge Dashboard',
    desc: 'A full-stack business dashboard for managing client projects, payment records and follow-ups across the NoluForge delivery workflow.',
    caseStudy: {
      problem: 'Managing client work means keeping project progress, deposits, outstanding balances and follow-up notes connected rather than scattered across separate records.',
      contribution: 'Built project and payment tracking, added activity timelines and note logging, and restructured the Express API with Prisma-backed data models.',
      decisions: 'Separated the React interface from the Express API. Used Prisma and PostgreSQL to link projects with payment, outreach and timeline records, and shared API helpers to connect the frontend.',
      results: 'Implemented a central workspace for project status, deposit tracking, payment-health metrics and activity history, with backend endpoints for project and follow-up records.',
    },
    tags: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    githubUrl: 'https://github.com/noluMolui/NoluForge--Dashboard',
    liveUrl: 'https://nolu-forge-dashboard.vercel.app/',
  },
  { 
    id: 'ForgeSetup (Full-Stack Application)', 
    title: 'ForgeSetup (Full-Stack Application)', 
    desc: 'A full-stack developer workspace application built with a React/Vite frontend and a Node.js/Express backend. Features seamless integration with the Google Gemini API to deliver real-time, intelligent developer assistance and automated project workflows. Securely backed by a cloud database architecture using MongoDB Atlas and fully deployed across Vercel and Render using automated CI/CD pipelines.', 
    tags: ['React', 'Node', 'Postgres'],
    liveUrl: 'https://nolu-foege-set-up.vercel.app/' 
  },
  { 
    id: 'HustleFlow-Job application tracker75day', 
    title: 'HustleFlow-Job application tracker', 
    desc: ' A full-stack application designed to centralize and manage the recruitment lifecycle. Features include secure user authentication, real-time application status updates, and a responsive data-grid for tracking professional opportunities.', 
    tags: ['React' , 'Node.js ', 'MongoDB' , 'Express'],
    liveUrl: 'https://job-application-tracker-1-3jsp.onrender.com/' 
  },
  { 
    id: 'Titelo Electrica Business Website', 
    title: 'Titelo Electrical Business Website', 
    desc: ' A clean, professional website built for an electrical company, focused on credibility, clarity, and ease of client contact.', 
    tags: ['HTML' , 'CSS' , 'JavaScript',],
    liveUrl: 'https://noluforge.co.za/' 
  },

    { 
    id: 'Business Website', 
    title: 'Business Website', 
    desc: 'An official business website showcasing full digital services, brand clarity, and a strong professional online presence.', 
    tags: ['HTML' , 'CSS' , 'JavaScript',],
    liveUrl: 'https://www.titelo.co.za/' 
  },

      { 
    id: 'Weather App', 
    title: 'Weather App', 
    desc: 'A weather application that consumes a public API to display real-time weather data through a simple, user-friendly interface.', 
    tags: ['HTML' , 'CSS' , 'JavaScript',],
    liveUrl: 'https://weatherappapipractice.netlify.app/' 
  },
]

const ProjectCard: React.FC<{ p: Project }> = ({ p }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rx = -(y - rect.height / 2) / 18
    const ry = (x - rect.width / 2) / 18
    setTilt({ rx, ry })
  }

  const reset = () => setTilt({ rx: 0, ry: 0 })

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      className="flex flex-col justify-between bg-gradient-to-br from-[#07060b] to-[#080512] border border-gray-800 rounded-xl p-6 shadow-neon hover:shadow-xl transition-shadow duration-300"
    >
      <div>
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold">{p.title}</h3>
        </div>
        <p className="mt-3 text-gray-300">{p.desc}</p>
        {p.caseStudy && (
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-emerald">Problem</dt>
              <dd className="mt-1 text-gray-300">{p.caseStudy.problem}</dd>
            </div>
            <div>
              <dt className="font-semibold text-emerald">My contribution</dt>
              <dd className="mt-1 text-gray-300">{p.caseStudy.contribution}</dd>
            </div>
            <div>
              <dt className="font-semibold text-emerald">Technical decisions</dt>
              <dd className="mt-1 text-gray-300">{p.caseStudy.decisions}</dd>
            </div>
            <div>
              <dt className="font-semibold text-emerald">Results</dt>
              <dd className="mt-1 text-gray-300">{p.caseStudy.results}</dd>
            </div>
          </dl>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-white/5 rounded-md text-crisp">
              {t}
            </span>
          ))}
        </div>
      </div>

      {(p.liveUrl || p.githubUrl || p.walkthroughUrl) && (
        <div className="mt-6 pt-4 border-t border-gray-800/50 flex flex-wrap gap-x-5 gap-y-3">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${p.title}`} className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
              Live Demo <span aria-hidden="true">→</span>
            </a>
          )}
          {p.githubUrl && (
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
              GitHub <span aria-hidden="true">→</span>
            </a>
          )}
          {p.walkthroughUrl && (
            <a href={p.walkthroughUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} video walkthrough`} className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
              Walkthrough <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      )}
    </motion.div>
  )
}

const Projects: React.FC = () => {
  const [showMore, setShowMore] = useState(false)

  return (
    <section id="projects" className="py-20 bg-obsidian text-crisp">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-8">Featured Work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PROJECTS.filter((p) => p.caseStudy).map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            type="button"
            aria-expanded={showMore}
            aria-controls="more-projects"
            onClick={() => setShowMore((previous) => !previous)}
            className="px-5 py-3 rounded-md border border-gray-700 text-crisp hover:border-emerald focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald transition-colors"
          >
            {showMore ? 'Show fewer projects' : 'More projects'}
          </button>
        </div>
        <div id="more-projects" hidden={!showMore}>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.filter((p) => !p.caseStudy).map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects