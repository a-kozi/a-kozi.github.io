type SiteHeaderProps = {
  workPage?: boolean
}

function SiteHeader({ workPage = false }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Anna, home">
        <span className="wordmark-name">ANNA KOZIOL</span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href={workPage ? '#work' : '/work.html'}>Projects</a>
        <a href="https://www.linkedin.com/in/anna-h-koziol/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        <a href="https://github.com/a-kozi" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}

export default SiteHeader
