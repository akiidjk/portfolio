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
      <div className="grid-2">
        {PROJECTS.slice(0, all ? undefined : 4).map((p) => {
          const repo = p.detail.find((d) => d.label === 'Repository')
          return (
            <article className="project" key={p.id}>
              <div>
                <h3>{p.title}</h3>
                <small>{p.year}</small>
              </div>
              <p className="lead">{p.subtitle}</p>
              <p>{p.description}</p>
              <small className="stack">{p.stack.join(' / ')}</small>
              {repo && (
                <a className="more" href={'https://github.com/' + repo.value}>
                  View on GitHub ↗
                </a>
              )}
            </article>
          )
        })}
      </div>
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
      <main className="lost">
        <Cursor />
        <h1>404</h1>
        <a href="/">Return home ↗</a>
      </main>
    )
  return (
    <>
      <Cursor />
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <div id="top" className={loading ? 'booting' : 'ready'} inert={loading}>
        <header>
          <a href="#top">akiidjk</a>
          <nav>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main>
          <div className="hero" id="about">
            <div className="art" aria-hidden="true">
              <img src="/assets/hand.jpg" alt="" />
            </div>
            {motion && !loading && <HeroCanvas />}
            <div className="profile">
              <div className="avatar">
                <img src="/assets/spidy.jpg" alt="" />
              </div>
              <div>
                <h1>
                  <span>Francesco</span>{' '}
                  <span>
                    Memoli<em>™</em>
                  </span>
                </h1>
                <small>Security / Microservices / DevOps</small>
              </div>
            </div>
          </div>
          <section className="bio" aria-label="About">
            <p>
              CS student at UNISA, CTF player and co-founder of <a href="https://bytethecookies.org">@bytethecookies</a>
              .
              <b className="caret" />
            </p>
            <div className="actions">
              <a className="cta primary" href="https://cal.com/akiidjk/30min">
                Book a call ↗
              </a>
              <a className="cta" href="/assets/cv.pdf" download>
                Download CV ↓
              </a>
            </div>
            <div className="links">
              {socials.map(([name, url]) => (
                <a key={name} href={url}>
                  {name} ↗
                </a>
              ))}
            </div>
          </section>
          <GithubActivity />
          <Work />
          <section id="experience">
            <h2>
              Experience<sup>02</sup>
            </h2>
            {ARCHIVE_ENTRIES.map((e) => (
              <div className="entry" key={e.event}>
                <small>{e.year}</small>
                <h3>{e.event}</h3>
                <span>{e.org}</span>
              </div>
            ))}
          </section>
        </main>
        <footer id="contact">
          <div className="wrap">
            <h2>
              Let's talk<em>.</em>
            </h2>
            <small className="status">Open to freelance work & CTF collaborations</small>
            <a className="email" href="mailto:me@akiidjk.dev">
              me@akiidjk.dev ↗
            </a>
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
