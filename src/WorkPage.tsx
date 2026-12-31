import { useState } from 'react'
import SiteHeader from './SiteHeader'

const interests = [
  'ROBOTICS',
  'SOFTWARE ENGINEERING',
  'QUANT',
  'COMPUTER VISION',
  'MACHINE LEARNING',
  'FINTECH',
  'ARTIFICIAL INTELLIGENCE',
  'ECONOMICS',
  'MEDICAL IMAGING',
  'SPACE TECH',
]

type Project = {
  id: string
  label: string
  category: string
  title: string
  description: string
  stack: string[]
  position: { x: number; y: number }
  color: string
}

const projects: Project[] = [
  {
    id: 'fruit',
    label: 'COMPUTER VISION',
    category: 'MACHINE LEARNING PROJECT · FALL 2026',
    title: 'Fruit Type and Freshness Classification',
    description:
      '• Developed a computer vision pipeline to classify fruit types and freshness using approximately 13,000 images.\n• Experimented with eight configurations across pretrained ResNet18/ResNet34 feature extraction, DINOv2 linear probing, partial fine-tuning, and Vision Transformers.\n• Optimized baseline classifiers with L2 feature normalization, hyperparameter tuning, and stratified splits.\n• Curated training and independent testing datasets and compared accuracy, precision, recall, macro-F1, and fruit-specific/freshness-specific performance.',
    stack: ['Python', 'PyTorch', 'scikit-learn', 'Computer Vision', 'Transfer Learning'],
    position: { x: 170, y: 148 },
    color: '#f48a3c',
  },
  {
    id: 'football',
    label: 'PREDICTIVE MODELING',
    category: 'MACHINE LEARNING PROJECT · FALL 2026',
    title: 'College Football Ranking Prediction',
    description:
      '• Built an end-to-end pipeline to predict final rankings using 12 seasons of poll data and five seasons of transfer data.\n• Applied K-Means clustering and silhouette analysis to identify team transfer strategies.\n• Engineered features and benchmarked multiple regression models to quantify transfer activity and historical ranking influence.\n• Evaluated chronological splits with MAE, RMSE, and Euclidean distance, outperforming a rankings-only baseline.',
    stack: ['Python', 'pandas', 'scikit-learn', 'K-Means', 'Regression', 'REST APIs'],
    position: { x: 440, y: 112 },
    color: '#f5bc65',
  },
  {
    id: 'traffic',
    label: 'CLOUD DATABASE',
    category: 'CHICAGO TRAFFIC · FALL 2026',
    title: 'Chicago Traffic & Driving Conditions',
    description:
      '• Developed and deployed a full-stack web application on Google Cloud Platform for real-time traffic, historical patterns, and weather across Chicago.\n• Designed MongoDB Atlas geospatial and compound indexes for location- and time-based queries.\n• Automated API ingestion with GCP cron jobs to populate MongoDB.\n• Built backend APIs and aggregation pipelines for efficient filtering and interactive visualization.',
    stack: ['Google Cloud Platform', 'MongoDB Atlas', 'Python'],
    position: { x: 320, y: 260 },
    color: '#82c9bd',
  },
  {
    id: 'species',
    label: 'DATABASE WEB APP',
    category: 'CLOUD DATABASE PROJECT · SPRING 2026',
    title: 'Endangered Species Database-Integrated Web Application',
    description:
      '• Built a full-stack application with a JavaScript/CSS frontend to track endangered species.\n• Used Google Cloud services and Cloud SQL with relational database design, complex SQL queries, triggers, and stored procedures.',
    stack: ['JavaScript', 'CSS', 'Google Cloud', 'Cloud SQL', 'SQL'],
    position: { x: 590, y: 238 },
    color: '#aaa6fa',
  },
  {
    id: 'allergy',
    label: 'MOBILE APPLICATION',
    category: 'ANDROID APP · FALL 2025',
    title: 'Allergy Detection Mobile Application',
    description:
      '• Developed a full-stack Android application that scans food barcodes and alerts users to allergens.\n• Implemented core functionality in Kotlin with responsive XML UIs, event-driven interactions, and RESTful API integrations.',
    stack: ['Kotlin', 'Android', 'XML', 'REST APIs'],
    position: { x: 472, y: 352 },
    color: '#e88198',
  },
  {
    id: 'economics',
    label: 'ECONOMICS',
    category: 'RISK & REGRESSION · SPRING 2025–SPRING 2026',
    title: 'Risk and Regression Analysis of Datasets',
    description:
      '• Calculated futures valuation, linear risk hedging, option cash flow asymmetry, binomial and Black-Scholes valuation, option Greeks, and VaR.\n• Created a stock portfolio efficient frontier model to analyze risk-return tradeoffs.\n• Applied linear regression to real datasets in R/RStudio, interpreting correlational and causal relationships and processing data.',
    stack: ['R', 'RStudio', 'Regression', 'Quantitative Finance'],
    position: { x: 190, y: 352 },
    color: '#b8d76a',
  },
  {
    id: 'soon',
    label: 'COMING SOON',
    category: 'IN PROGRESS',
    title: 'More projects',
    description: 'Additional projects are in progress. Check back soon.',
    stack: ['Stay curious'],
    position: { x: 635, y: 118 },
    color: '#cbd4d8',
  },
]

const connections = [
  ['fruit', 'football'],
  ['fruit', 'traffic'],
  ['football', 'traffic'],
  ['traffic', 'species'],
  ['species', 'allergy'],
  ['allergy', 'economics'],
  ['economics', 'fruit'],
  ['soon', 'football'],
  ['soon', 'species'],
] as const

function WorkPage() {
  const [selectedId, setSelectedId] = useState('fruit')
  const selectedProject = projects.find((project) => project.id === selectedId) ?? projects[0]

  function handleNodeKeyDown(event: React.KeyboardEvent<SVGGElement>, id: string) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setSelectedId(id)
    }
  }

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader workPage />
      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1, 2, 3].map((set) => (
            <span className="ticker-set" key={set}>
              {interests.map((interest) => (
                <span className="ticker-item" key={`${set}-${interest}`}>
                  <span className="ticker-dot" />
                  {interest}
                </span>
              ))}
            </span>
          ))}
        </div>
        <span className="sr-only">Robotics, software engineering, quant, computer vision, machine learning, fintech, artificial intelligence, economics, medical imaging, and space technology</span>
      </div>
      <section className="work-section section-shell work-page-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow"> A FEW THINGS I’VE BEEN BUILDING</p>
            <h1>Ideas in <span>orbit.</span></h1>
          </div>
          <p className="section-aside">A living map of the questions<br />I like to work on.</p>
        </div>

        <div className="work-grid" id="main-content">
          <div className="graph-card">
            <div className="graph-topline">
              <span><span className="live-dot" /> INTEREST MAP</span>
              <span className="graph-hint">SELECT A NODE <span aria-hidden="true">↘</span></span>
            </div>
            <svg className="interest-graph" viewBox="0 0 760 430" role="group" aria-label="Interactive map of project interests">
              <defs>
                <radialGradient id="graph-glow">
                  <stop offset="0" stopColor="#f07835" stopOpacity=".17" />
                  <stop offset="1" stopColor="#f07835" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="380" cy="215" r="205" fill="url(#graph-glow)" />
              {[0, 1, 2].map((ring) => <ellipse key={ring} className="orbit-ring" cx="380" cy="215" rx={165 + ring * 53} ry={62 + ring * 50} transform="rotate(-27 380 215)" />)}
              {connections.map(([from, to]) => {
                const start = projects.find((project) => project.id === from)!
                const end = projects.find((project) => project.id === to)!
                return <line key={`${from}-${to}`} className={`graph-line ${selectedId === from || selectedId === to ? 'is-connected' : ''}`} x1={start.position.x} y1={start.position.y} x2={end.position.x} y2={end.position.y} />
              })}
              {projects.map((project, index) => (
                <g
                  aria-label={`${project.label}: ${project.title}`}
                  aria-pressed={selectedId === project.id}
                  className={`graph-node ${selectedId === project.id ? 'is-selected' : ''}`}
                  key={project.id}
                  onClick={() => setSelectedId(project.id)}
                  onKeyDown={(event) => handleNodeKeyDown(event, project.id)}
                  role="button"
                  tabIndex={0}
                  transform={`translate(${project.position.x} ${project.position.y})`}
                >
                  <circle className="node-halo" r={selectedId === project.id ? 32 : 25} fill={project.color} />
                  <circle className="node-core" r={selectedId === project.id ? 6 : 4} fill={project.color} />
                  <text className="node-label" x="0" y={index % 2 === 0 ? 42 : -31} textAnchor="middle">{project.label}</text>
                  {selectedId === project.id && <circle className="node-pulse" r="14" />}
                </g>
              ))}
              <text className="graph-center-label" x="380" y="215" textAnchor="middle">BUILD WITH</text>
              <text className="graph-center-label graph-center-sub" x="380" y="232" textAnchor="middle">PURPOSE</text>
            </svg>
            <div className="graph-legend"><span><i /> CONNECTED IDEAS</span><span>UIUC · CS + ECON</span></div>
          </div>

          <article className="project-card" aria-live="polite">
            <div className="project-card-top">
              <span className="project-index">PROJECT / 0{projects.findIndex((project) => project.id === selectedId) + 1}</span>
              <span className="project-orbit" style={{ '--project-color': selectedProject.color } as React.CSSProperties}>✳</span>
            </div>
            <p className="project-category">{selectedProject.category}</p>
            <h2>{selectedProject.title}</h2>
            <p className="project-description">{selectedProject.description}</p>
            <div className="stack-list">
              {selectedProject.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
            <p className="project-note">CLASS & PERSONAL PROJECTS · MORE SOON</p>
          </article>
        </div>
      </section>
      <footer className="project-footer footer-bottom">
        <div className="social-links">
          <a href="https://www.linkedin.com/in/anna-h-koziol/" target="_blank" rel="noreferrer">LINKEDIN <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/a-kozi" target="_blank" rel="noreferrer">GITHUB <span aria-hidden="true">↗</span></a>
        </div>
        <span className="copyright">Designed and developed by me. © {new Date().getFullYear()}</span>
      </footer>
    </main>
  )
}

export default WorkPage
