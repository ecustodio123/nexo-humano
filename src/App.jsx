import React, { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, HeartHandshake, Menu, MessageCircle, Phone, X } from 'lucide-react'
import {
  about, approach, audience, brand, contact, contactIntro, hero, invitation, navigation, photos,
  services, servicesIntro, values, wellbeing, whatsappLink,
} from './content'

function WhatsAppIcon({ size = 20 }) {
  return (
    <span className="whatsapp-icon" aria-hidden="true">
      <MessageCircle size={size} />
      <Phone size={size / 2} />
    </span>
  )
}

function WhatsAppLink({ children, message, className, ...props }) {
  return (
    <a className={className} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}

function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label={`${brand.name}, inicio`}>
      <img src={brand.logo} alt={`${brand.name}. ${brand.slogan}.`} width="560" height="267" />
    </a>
  )
}

function NavLinks({ onNavigate }) {
  return (
    <ul className="nav-links">
      {navigation.map(({ id, label }) => (
        <li key={id}><a href={`#${id}`} onClick={onNavigate}>{label}</a></li>
      ))}
    </ul>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }

  function navigate(event) {
    const target = document.getElementById(event.currentTarget.hash.slice(1))
    setOpen(false)
    target?.focus({ preventScroll: true })
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegación principal">
          <NavLinks />
        </nav>
        <WhatsAppLink className="button header-cta">
          <WhatsAppIcon size={18} />
          Conversemos
        </WhatsAppLink>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav className="mobile-nav" id="menu-movil" aria-label="Navegación móvil" hidden={!open}>
        <div className="container">
          <NavLinks onNavigate={navigate} />
          <WhatsAppLink className="button" onClick={() => { setOpen(false); toggle.current?.focus() }}>
            <WhatsAppIcon size={18} />
            Conversemos
          </WhatsAppLink>
        </div>
      </nav>
    </header>
  )
}

function Photo({ photo, priority = false }) {
  const small = `/images/${photo.name}-640.webp`
  const large = `/images/${photo.name}-${photo.width}.webp`
  return (
    <img
      src={large}
      srcSet={`${small} 640w, ${large} ${photo.width}w`}
      sizes="(min-width: 1240px) 600px, (min-width: 900px) 49vw, calc(100vw - 40px)"
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'auto' : 'async'}
    />
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container intro-layout">
        <div className="intro-copy">
          <p className="section-label">{hero.label}</p>
          <h1 id="hero-title">{hero.title}{' '}<span>{hero.accent}</span></h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <WhatsAppLink className="button" message={contact.business}>
              <WhatsAppIcon />
              Conversemos sobre tu empresa
            </WhatsAppLink>
            <a className="text-link" href="#servicios">
              Conoce nuestros servicios <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="hero-photo"><Photo photo={photos.hero} priority /></div>
          <figcaption className="hero-note">
            <span className="note-icon"><HeartHandshake size={23} aria-hidden="true" /></span>
            <span>{hero.note}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function SectionHeading({ id, label, title, description }) {
  return (
    <div className="section-heading">
      {label && <p className="section-label">{label}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function IconList({ items, className }) {
  return (
    <ul className={className} role="list">
      {items.map(({ icon: Icon, title, description }) => (
        <li key={title}>
          <span className="icon-chip"><Icon size={23} aria-hidden="true" /></span>
          <div>
            <h3>{title}</h3>
            {description && <p>{description}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

function ValueStrip() {
  return (
    <section className="value-strip" aria-label="Nuestra propuesta de valor">
      <IconList items={values} className="container value-list" />
    </section>
  )
}

function About() {
  return (
    <section className="section" id="nosotros" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container about-grid">
        <div className="about-copy">
          <SectionHeading id="about-title" {...about} />
          <p className="slogan">{brand.slogan}</p>
        </div>
        <figure className="about-visual">
          <div className="about-photo"><Photo photo={photos.about} /></div>
        </figure>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="servicios" aria-labelledby="services-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="services-title" {...servicesIntro} />
        <ul className="service-grid" role="list">
          {services.map(({ icon: Icon, title, description }) => (
            <li className="service" key={title}>
              <div className="service-title">
                <span className="icon-chip"><Icon size={23} aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
              <WhatsAppLink
                className="text-link"
                aria-label={`Consultar servicio de ${title.toLocaleLowerCase('es-PE')}`}
                message={`Hola, Nexo Humano. Me gustaría recibir información sobre ${title.toLocaleLowerCase('es-PE')} para mi empresa.`}
              >
                Consultar servicio <ArrowRight size={17} aria-hidden="true" />
              </WhatsAppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Wellbeing() {
  return (
    <section className="section wellbeing" aria-labelledby="wellbeing-title">
      <div className="container wellbeing-grid">
        <SectionHeading id="wellbeing-title" title={wellbeing.title} />
        <IconList items={wellbeing.goals} className="goal-list" />
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section approach" id="enfoque" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="approach-title" {...approach} />
        <ol className="steps" role="list">
          {approach.steps.map(({ title, description }, index) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Audience() {
  return (
    <section className="section audience" aria-labelledby="audience-title">
      <div className="container audience-grid">
        <SectionHeading id="audience-title" title={audience.title} />
        <IconList items={audience.groups} className="audience-list" />
      </div>
    </section>
  )
}

function Invitation() {
  return (
    <section className="invitation" aria-labelledby="invitation-title">
      <div className="container">
        <div className="invitation-panel">
          <SectionHeading id="invitation-title" {...invitation} />
          <WhatsAppLink className="button button-light" message={contact.business}>
            <WhatsAppIcon />
            Solicitar información
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contacto" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container contact-grid">
        <SectionHeading id="contact-title" {...contactIntro} />
        <div className="contact-panel">
          <span className="icon-chip"><WhatsAppIcon size={26} /></span>
          <div>
            <h3>{brand.name}</h3>
            <p>WhatsApp</p>
            <WhatsAppLink className="contact-number">{contact.displayNumber}</WhatsAppLink>
          </div>
          <WhatsAppLink className="button">
            Iniciar conversación <ArrowRight size={17} aria-hidden="true" />
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}

function CopyrightYear({ buildYear }) {
  const [year, setYear] = useState(buildYear ?? new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])
  return year
}

function Footer({ buildYear }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Logo />
          <nav aria-label="Navegación del pie de página"><NavLinks /></nav>
          <WhatsAppLink className="text-link">
            <WhatsAppIcon size={18} /> {contact.displayNumber}
          </WhatsAppLink>
        </div>
        <div className="footer-meta">
          <p>© <CopyrightYear buildYear={buildYear} /> {brand.name}.</p>
          <p>
            Fotografías ilustrativas de <a href={photos.hero.source}>fauxels</a> en <a href={photos.about.source}>Pexels</a>.
          </p>
          <p>Demostración web desarrollada por <a href="https://kafkatech.online/">Kafka Tech</a>.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App({ renderYear }) {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <ValueStrip />
        <About />
        <Services />
        <Wellbeing />
        <Approach />
        <Audience />
        <Invitation />
        <Contact />
      </main>
      <Footer buildYear={renderYear} />
      <WhatsAppLink className="floating-whatsapp" aria-label="Conversar por WhatsApp">
        <WhatsAppIcon size={27} />
      </WhatsAppLink>
    </>
  )
}
