import { useEffect, useRef, useState } from 'react'
import { cv } from './data/cv'
import { CyberCore } from './components/CyberCore'
import { GlitchText } from './components/motion/GlitchText'
import { usePortfolioMotion } from './hooks/usePortfolioMotion'
import './styles/interface.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const navigation = [
  ['Trabalhos', '#trabalhos'],
  ['Sobre', '#sobre'],
  ['Trajetória', '#trajetoria'],
]

function Arrow({ down = false }) {
  return (
    <svg
      className="m-arrow"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={down ? 'M12 4v16m-6-6 6 6 6-6' : 'M5 19 19 5M5 5h14v14'}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export default function App() {
  const rootRef = useRef(null)
  const menuButtonRef = useRef(null)
  const [menu, setMenu] = useState(false)
  const [paused, setPaused] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  usePortfolioMotion(rootRef)

  useEffect(() => {
    if (!menu) return
    const close = (event) => {
      if (event.key === 'Escape') {
        setMenu(false)
        menuButtonRef.current?.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false)
    }
    document.body.style.overflow = 'hidden'
    rootRef.current?.querySelector('.nav__links a')?.focus()
    document.addEventListener('keydown', close)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', close)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menu])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(cv.email)
      setCopyStatus('E-mail copiado.')
    } catch {
      setCopyStatus(`Copie o endereço: ${cv.email}`)
    }
  }

  return (
    <div
      className="interface"
      ref={rootRef}
      data-motion={paused ? 'off' : 'on'}
    >
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#conteudo">
            Pular para o conteúdo
          </a>
          <a
            className="nav__logo"
            href="#inicio"
            aria-label="Vinicius Butrico, início"
            onClick={() => setMenu(false)}
          >
            <span className="brand-mark" aria-hidden="true">
              b<span>_</span>
            </span>
            <span>
              butrico<span className="brand-suffix">31</span>
            </span>
          </a>
          <nav
            id="navigation"
            className={`nav__links ${menu ? 'is-open' : ''}`}
            aria-label="Navegação principal"
          >
            {navigation.map(([label, href]) => (
              <a
                className="nav__link"
                key={href}
                href={href}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
            <a
              className="nav__link mobile-contact"
              href="#contato"
              onClick={() => setMenu(false)}
            >
              Contato <Arrow />
            </a>
          </nav>
          <div className="nav__actions">
            <a
              className="nav-contact"
              href="#contato"
              onClick={() => setMenu(false)}
            >
              Contato <Arrow />
            </a>
          </div>
          <button
            ref={menuButtonRef}
            className="nav__toggle"
            type="button"
            aria-expanded={menu}
            aria-controls="navigation"
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? 'Fechar −' : 'Menu +'}
          </button>
        </div>
      </header>
      <main id="conteudo" tabIndex="-1" inert={menu}>
        <section
          className="hero hero--split"
          id="inicio"
          data-enter
          aria-labelledby="hero-title"
        >
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__head">
                <div className="hero-heading">
                  <h1
                    id="hero-title"
                    aria-label="Vinicius Butrico"
                    data-enter-whole
                  >
                    <GlitchText>Vinicius</GlitchText>{' '}
                    <GlitchText>Butrico</GlitchText>
                  </h1>
                  <p className="hero-role">
                    Desenvolvedor full stack em Mogi Guaçu, SP
                  </p>
                </div>
                <div className="hero-intro">
                  <p className="hero__lead">
                    Faço APIs, integrações de pagamento e automações que ligam
                    sistemas que não foram feitos para conversar.
                  </p>
                  <div className="btn-row">
                    <a className="btn btn--primary" href="#trabalhos">
                      Ver trabalhos <Arrow down />
                    </a>
                    <a
                      className="btn btn--secondary"
                      href={`https://${cv.github}`}
                      {...external}
                    >
                      Ver GitHub <Arrow />
                    </a>
                  </div>
                </div>
              </div>
              <div className="hero__stage" data-three-scene="cyber-core">
                <CyberCore paused={paused} />
                <button
                  className="motion-control"
                  onClick={() => setPaused(!paused)}
                  aria-pressed={paused}
                >
                  <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span>
                  {paused ? 'Retomar animação' : 'Pausar animação'}
                </button>
              </div>
            </div>
          </div>
        </section>

        <div
          className="block"
          id="trabalhos"
          role="region"
          aria-labelledby="trabalhos-title"
        >
          <div className="wrap">
            <h2 className="block-title" id="trabalhos-title">
              Trabalhos
            </h2>
            <ul className="works">
              {cv.projetos.map((project) => (
                <li className="work" key={project.title}>
                  <div className="work-name">
                    <h3>{project.title}</h3>
                    <p>{project.client}</p>
                    {project.year && <p>{project.year}</p>}
                  </div>
                  <div className="work-body">
                    <p>{project.description}</p>
                    <ol
                      className="flow"
                      aria-label={`Caminho dos dados em ${project.title}`}
                    >
                      {project.fluxo.map((step, i) => (
                        <li key={step} style={{ '--step': i }}>
                          {step}
                        </li>
                      ))}
                    </ol>
                    <div className="work-meta">
                      <p>{project.tags.join(', ')}</p>
                      {project.repo && (
                        <a
                          className="link"
                          href={`https://${project.repo}`}
                          {...external}
                        >
                          Ver código <Arrow />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="block"
          id="sobre"
          role="region"
          aria-labelledby="sobre-title"
        >
          <div className="wrap">
            <h2 className="block-title" id="sobre-title">
              Sobre
            </h2>
            <div className="split">
              <div className="about">
                <p>
                  Sou o Vinicius. Comecei na mecatrônica e hoje estudo Sistemas
                  de Informação e desenvolvo para a web.
                </p>
                <p>
                  De gateways de pagamento a fluxos de atendimento, gosto de
                  entender a operação antes de escrever o código.
                </p>
              </div>
              <dl className="stack">
                {cv.stack.map(([name, items]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div
          className="block"
          id="trajetoria"
          role="region"
          aria-labelledby="trajetoria-title"
        >
          <div className="wrap">
            <h2 className="block-title" id="trajetoria-title">
              Trajetória
            </h2>
            <ol className="timeline">
              {cv.experiencia.map((item) => (
                <li key={item.empresa}>
                  <p className="timeline-date">{item.periodo}</p>
                  <div>
                    <h3>{item.empresa}</h3>
                    <p className="timeline-role">{item.cargo}</p>
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              {cv.formacao.map((item) => (
                <li key={item.curso}>
                  <p className="timeline-date">{item.periodo}</p>
                  <div>
                    <h3>{item.escola}</h3>
                    <p className="timeline-role">{item.curso}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="languages">
              Idiomas:{' '}
              {cv.idiomas
                .map(([language, level]) => `${language} (${level})`)
                .join(', ')}
              .
            </p>
          </div>
        </div>
      </main>
      <footer
        inert={menu}
        className="contact"
        id="contato"
        aria-labelledby="contact-title"
      >
        <div className="wrap">
          <h2 className="block-title" id="contact-title">
            Fala comigo
          </h2>
          <a className="contact-email" href={`mailto:${cv.email}`}>
            {cv.email}
          </a>
          <div className="contact-actions">
            <button className="btn btn--secondary" onClick={copyEmail}>
              Copiar e-mail
            </button>
            <span className="copy-status" role="status">
              {copyStatus}
            </span>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Vinicius Butrico</span>
            <div className="social-links">
              <a href={`https://${cv.github}`} {...external}>
                GitHub <Arrow />
              </a>
              <a href={`https://${cv.linkedin}`} {...external}>
                LinkedIn <Arrow />
              </a>
              <a
                href={`https://wa.me/55${cv.telefone.replace(/\D/g, '')}`}
                {...external}
              >
                WhatsApp <Arrow />
              </a>
            </div>
            <a href="#inicio">Voltar ao topo</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
