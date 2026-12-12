import { GithubActivity } from './components/github/GithubActivity'
import { LoadingScreen } from './components/LoadingScreen'
import { Cursor } from './components/Cursor'
import { HeroCanvas } from './components/HeroCanvas'
import { useEffect, useState } from 'react'
import { PROJECTS } from './data/projects'
import { ARCHIVE_ENTRIES } from './data/archive-entries'
import { isKnownRoute } from './route-meta'

const socials = [
  ['GitHub', 'https://github.com/akiidjk'],
  ['LinkedIn', 'https://www.linkedin.com/in/francesco-memoli-b05a542ab/'],
  ['Instagram', 'https://www.instagram.com/akiidjk/'],
  ['X', 'https://x.com/akiidjk'],
  ['ByteTheCookies', 'https://bytethecookies.org'],
]
function Work() {
  const [all, setAll] = useState(false)
  return (
    <section id="projects">
      <h2>
        Selected projects<sup>01</sup>
      </h2>
      {PROJECTS.slice(0, all ? undefined : 4).map((p) => {
        const repo = p.detail.find((d) => d.label === 'Repository')
        return (
          <details key={p.id}>
            <summary>
              <strong>{p.title}</strong>
              <span>{p.subtitle}</span>
              <small>{p.year}</small>
            </summary>
            <div className="info">
              <p>{p.description}</p>
              <small>{p.stack.join(' / ')}</small>
              {repo && <a href={'https://github.com/' + repo.value}>View on GitHub ↗</a>}
            </div>
          </details>
        )
      })}
      <button onClick={() => setAll(!all)} aria-expanded={all}>
        {all ? 'Show fewer projects −' : `View all ${PROJECTS.length} projects +`}
      </button>
    </section>
  )
}
export default function App({ initialPath = '/' }: { initialPath?: string }) {
  const [loading, setLoading] = useState(true)
  const [motion, setMotion] = useState(false)
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setMotion(!query.matches)
      if (query.matches) setLoading(false)
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (loading) return
    if (initialPath !== '/' && !location.hash) document.getElementById(initialPath.slice(1))?.scrollIntoView()
  }, [initialPath, loading])
  if (!isKnownRoute(initialPath))
    return (
      <main>
        <Cursor />
        <h1>404</h1>
        <a href="/">Return home ↗</a>
      </main>
    )
  return (
    <>
      <Cursor />
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <div className={loading ? 'booting' : 'ready'} inert={loading}>
        <header id="top">
          <a aria-label="akiidjk home" className="brand" href="#top">
            <img src="/assets/spidy.jpg" alt="" />
            akiidjk
          </a>
          <nav>
            <a href="#projects">[Projects]</a>
            <a href="#experience">[Experience]</a>
            <a href="#contact">[Contact]</a>
          </nav>
        </header>
        <main>
          <div className="hero" id="about">
            <div className="art" aria-hidden="true">
              <img src="/assets/hand.jpg" alt="" />
            </div>
            {motion && !loading && <HeroCanvas />}
            <div className="intro">
              <small>Security / Microservices / DevOps</small>
              <h1>
                <span>Francesco</span>{' '}
                <span>
                  Memoli<em>™</em>
                </span>
              </h1>
              <div className="baseline">
                <p>
                  CS student at UNISA, CTF player and co-founder of{' '}
                  <a href="https://bytethecookies.org">@bytethecookies</a>.<b className="caret" />
                </p>
                <a href="#projects">[ Scroll ↓ ]</a>
              </div>
            </div>
          </div>
          <Work />
          <GithubActivity />
          <section id="experience">
            <h2>
              Experience<sup>02</sup>
            </h2>
            {ARCHIVE_ENTRIES.map((e) => (
              <div className="entry" key={e.event}>
                <small>{e.year}</small>
                <strong>{e.event}</strong>
                <span>{e.org}</span>
              </div>
            ))}
          </section>
        </main>
        <footer id="contact">
          <div className="wrap">
            <small className="status">Open to freelance work & CTF collaborations</small>
            <h2>
              Let's talk<em>.</em>
            </h2>
            <a className="email" href="mailto:me@akiidjk.dev">
              me@akiidjk.dev ↗
            </a>
            <div className="links">
              <a href="/assets/cv.pdf" download>
                Download CV ↓
              </a>
              <a href="https://cal.com/akiidjk/30min">Book a call ↗</a>
              {socials.map(([name, url]) => (
                <a key={name} href={url}>
                  {name} ↗
                </a>
              ))}
            </div>
            <div className="end">
              <small>© 2026 Francesco Memoli</small>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
