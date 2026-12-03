import { useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Dribbble, Instagram, Linkedin, Sparkles } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const ease = [0.25, 0.1, 0.25, 1] as const
const portrait = 'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png'
const photos = [
  'photo-1618005182384-a83a8bd57fbe', 'photo-1634017839464-5c339ebe3cb4', 'photo-1634986666676-ec8fd927c23d',
  'photo-1635776062127-d379bfcba9f8', 'photo-1642104704074-907c0698cbd9', 'photo-1618172193763-c511deb635ca',
  'photo-1618556450994-a6a128ef0d9d', 'photo-1643123510655-458ac4d2e7fb', 'photo-1639803936518-7d79a2e47b1a',
].map((id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`)
const work = [
  { id: '01', name: 'Offbeat Objects', category: 'Client · Product world', year: '2025', images: photos.slice(0, 3) },
  { id: '02', name: 'Morrow Sound', category: 'Personal · Music identity', year: '2024', images: photos.slice(3, 6) },
  { id: '03', name: 'Orbit House', category: 'Client · Digital launch', year: '2024', images: photos.slice(6, 9) },
]
const offers = [
  { name: 'Still life', price: 'from $480', copy: 'One considered image for a product, campaign, or a very good idea.', list: ['One custom 3D scene', 'Two final crops', 'Two feedback rounds'] },
  { name: 'Short story', price: 'from $1,450', copy: 'A short, tactile animation to make people stop and take another look.', list: ['Up to 15 seconds', 'Sound-ready delivery', 'Three feedback rounds'] },
  { name: 'The whole thing', price: 'Let’s scope it', copy: 'A joined-up visual world, from the first sketch to the final experience.', list: ['Custom creative direction', '3D, motion & digital', 'A plan built around you'] },
]

function FadeIn({ children, delay = 0, duration = .7, x = 0, y = 30, className = '' }: { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, margin: '50px', amount: .12 }} transition={{ delay, duration, ease }}>{children}</motion.div>
}

function ContactButton({ label = 'Contact Me' }: { label?: string }) {
  return <a className="contact-button" href="mailto:studio@vegavega.design?subject=Let%27s%20make%20something"><span>{label}</span><ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" /></a>
}

function Magnet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return
    const bounds = ref.current.getBoundingClientRect()
    const dx = event.clientX - (bounds.left + bounds.width / 2)
    const dy = event.clientY - (bounds.top + bounds.height / 2)
    setOffset(Math.abs(dx) < bounds.width / 2 + 150 && Math.abs(dy) < bounds.height / 2 + 150 ? { x: dx / 3, y: dy / 3 } : { x: 0, y: 0 })
  }
  return <div ref={ref} className="magnet-wrap" onMouseMove={move} onMouseLeave={() => setOffset({ x: 0, y: 0 })} style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}>{children}</div>
}

function Navbar() {
  return <motion.nav className="navbar" aria-label="Main navigation" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease }}>
    <a className="nav-mark" href="#home" aria-label="Vega, home">V<span>.</span></a>
    <div className="nav-links"><a href="#about">About</a><a href="#pricing">Price</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
    <span className="availability"><i /> Available for select projects</span>
  </motion.nav>
}

function Hero() {
  const reduceMotion = useReducedMotion()
  return <section className="hero" id="home"><Navbar /><div className="hero-content">
    <motion.p className="eyebrow hero-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .7 }}>3D artist & visual storyteller <span>—</span> Porto / Everywhere</motion.p>
    <div className="hero-heading-wrap"><motion.h1 className="hero-heading" initial={reduceMotion ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .9, ease }}>Hi, i&apos;m vega<span className="heading-period">.</span></motion.h1></div>
    <div className="hero-bottom"><motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .7, ease }}>A 3D artist making curious worlds, tactile imagery, and digital things with character.</motion.p><motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5, duration: .7, ease }}><ContactButton /></motion.div></div>
    <motion.div className="hero-orbit orbit-one" aria-hidden="true" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}><span /></motion.div><motion.div className="hero-orbit orbit-two" aria-hidden="true" animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}><span /></motion.div>
    <motion.div className="hero-portrait" initial={reduceMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6, duration: 1, ease }}><Magnet><img src={portrait} alt="Vega, independent 3D artist" loading="eager" /></Magnet><span className="portrait-caption">Ideas made tangible.<br />Worlds made memorable.</span></motion.div>
    <div className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={16} aria-hidden="true" /></div><span className="hero-index">Vega / 2025—26</span>
  </div></section>
}

function MarqueeRow({ images, direction, progress }: { images: string[]; direction: 'left' | 'right'; progress: MotionValue<number> }) {
  const reduceMotion = useReducedMotion()
  const x = useTransform(progress, [0, 1], direction === 'right' ? ['-200px', '0px'] : ['0px', '-200px'])
  return <motion.div className="marquee-track" style={{ x: reduceMotion ? 0 : x, willChange: 'transform' }}>{[...images, ...images, ...images].map((src, index) => <motion.div className="marquee-tile" key={`${src}-${index}`} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .6, delay: (index % images.length) * .035, ease }}><img src={src} alt={`Vega visual experiment ${index % images.length + 1}`} loading="lazy" /></motion.div>)}</motion.div>
}

function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return <section className="marquee-section" ref={ref} aria-label="A selection of visual experiments"><div className="marquee-intro"><span className="eyebrow">A few things from the sketchbook</span><span className="marquee-count">Visual notes / 09</span></div><div className="marquee-row"><MarqueeRow images={photos.slice(0, 5)} direction="right" progress={scrollYProgress} /></div><div className="marquee-row"><MarqueeRow images={photos.slice(4, 9)} direction="left" progress={scrollYProgress} /></div></section>
}

function Character({ char, progress, index, length }: { char: string; progress: MotionValue<number>; index: number; length: number }) {
  const start = index / length
  const opacity = useTransform(progress, [start, Math.min(1, start + .045)], [.2, 1])
  return <span className="char-wrap"><span aria-hidden="true">{char === ' ' ? '\u00a0' : char}</span><motion.span className="char-animated" style={{ opacity }} aria-hidden="true">{char === ' ' ? '\u00a0' : char}</motion.span></span>
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start .8', 'end .2'] })
  return <p ref={ref} className="animated-copy" aria-label={text}>{Array.from(text).map((char, index) => <Character key={`${index}-${char}`} char={char} progress={scrollYProgress} index={index} length={Array.from(text).length} />)}</p>
}

function About() {
  return <section className="about-section" id="about">
    <motion.div className="about-art art-moon" aria-hidden="true" initial={{ opacity: 0, x: -55 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .9, ease }}><span /></motion.div>
    <motion.div className="about-art art-object" aria-hidden="true" initial={{ opacity: 0, x: -55 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .9, delay: .12, ease }}><span /></motion.div>
    <motion.div className="about-art art-lego" aria-hidden="true" initial={{ opacity: 0, x: 55 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .9, delay: .16, ease }}><span /></motion.div>
    <motion.div className="about-art art-group" aria-hidden="true" initial={{ opacity: 0, x: 55 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .9, delay: .24, ease }}><span /></motion.div>
    <div className="about-content"><FadeIn><p className="eyebrow section-kicker">The person behind the pixels</p></FadeIn><FadeIn delay={.05}><h2 className="hero-heading section-heading">About Vega<span className="heading-period">.</span></h2></FadeIn><AnimatedText text="I’m an independent 3D artist who loves building curious objects, atmosphere-filled scenes, and playful digital experiences. Over the last few years I’ve helped good people turn ambitious ideas into thoughtful visuals. Let’s make something that feels unmistakably yours." /><FadeIn delay={.2}><ContactButton label="Let's talk" /></FadeIn></div>
    <span className="about-side-note">Curiosity, shaped into form.</span>
  </section>
}

function Services() {
  const services = [
    ['01', '3D Worlds', 'Objects, characters, and environments built with a little personality and a lot of care.'],
    ['02', 'Motion Stories', 'Short films and loops that give products, ideas, and identities a sense of life.'],
    ['03', 'Visual Identity', 'An original visual language with the right details to feel like only you.'],
    ['04', 'Art Direction', 'A clear, distinctive point of view that brings every part of a launch together.'],
    ['05', 'Digital Spaces', 'Intuitive websites and interactive moments with room for a little surprise.'],
  ]
  return <section className="services-section" id="services"><div className="services-topline"><p className="eyebrow">A little bit of everything</p><p className="eyebrow">Ways we can work / 05</p></div><FadeIn><h2 className="services-heading">Services<span>.</span></h2></FadeIn><div className="services-list">{services.map(([num, name, copy], index) => <FadeIn key={num} delay={index * .08} className="service-fade"><article className="service-item"><span className="service-number">{num}</span><div className="service-copy"><h3>{name}</h3><p>{copy}</p></div><ArrowUpRight className="service-arrow" size={24} aria-hidden="true" /></article></FadeIn>)}</div><FadeIn delay={.2}><p className="services-note"><Sparkles size={16} aria-hidden="true" /> The best work starts with a good conversation.</p></FadeIn></section>
}

function CaseStudy({ item, index }: { item: typeof work[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (work.length - index - 1) * .025])
  return <div className="project-card-outer" ref={ref}><motion.article className="project-card" style={{ scale: reduceMotion ? 1 : scale, top: `calc(96px + ${index * 28}px)` }}>
    <div className="project-card-head"><span className="project-number">{item.id}</span><div className="project-title-wrap"><p className="project-category">{item.category} <span>·</span> {item.year}</p><h3>{item.name}</h3></div><a className="live-button" href="#contact">Discuss a similar idea <ArrowUpRight size={14} /></a></div>
    <div className="project-gallery"><div className="project-gallery-left"><motion.img initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7, ease }} src={item.images[0]} alt={`${item.name} visual study`} loading="lazy" /><motion.img initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7, delay: .08, ease }} src={item.images[1]} alt={`${item.name} detail`} loading="lazy" /></div><motion.img className="project-gallery-feature" initial={reduceMotion ? false : { opacity: 0, scale: .98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .8, delay: .12, ease }} src={item.images[2]} alt={`${item.name} featured artwork`} loading="lazy" /></div>
    <div className="project-card-foot"><span>Creative direction / 3D / delivery</span><span>{item.id} / 03</span></div>
  </motion.article></div>
}

function Projects() {
  return <section className="projects-section" id="projects"><div className="projects-heading-row"><div><p className="eyebrow">A handful of recent explorations</p><h2 className="hero-heading section-heading">Projects<span className="heading-period">.</span></h2></div><span className="projects-side-label">Selected work<br />2024 — 2025</span></div><div className="projects-stack">{work.map((item, index) => <CaseStudy key={item.id} item={item} index={index} />)}</div><FadeIn><div className="projects-end"><span>More stories are in the making</span><ArrowDownRight size={19} aria-hidden="true" /></div></FadeIn></section>
}

function Pricing() {
  return <section className="pricing-section" id="pricing"><div className="pricing-heading"><div><p className="eyebrow">Thoughtful work, clear scope</p><h2>Ways to<br />work together<span>.</span></h2></div><FadeIn delay={.1}><p>Every brief is different. These sample starting points help us find a shape for yours.</p></FadeIn></div><div className="pricing-grid">{offers.map((offer, index) => <FadeIn key={offer.name} delay={index * .1}><article className={`price-card ${index === 1 ? 'price-card-featured' : ''}`}><p className="price-tier">0{index + 1} / Sample package</p><h3>{offer.name}</h3><p className="price-amount">{offer.price}</p><p className="price-description">{offer.copy}</p><ul>{offer.list.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul><a href="#contact">Ask about a project <ArrowUpRight size={15} /></a></article></FadeIn>)}</div><FadeIn><p className="pricing-footnote">Sample rates only — final quote depends on the scope and deliverables.</p></FadeIn></section>
}

function Process() {
  const steps = [['01', 'Start with a chat', 'We talk through the why, the audience, and the feeling you want to leave behind.'], ['02', 'Shape the idea', 'I share a direction and a few visual routes, then we choose the one with the most spark.'], ['03', 'Make it sing', 'The world gets built, polished, and delivered ready to meet its audience.']]
  return <section className="process-section"><div className="process-intro"><FadeIn><p className="eyebrow">A straightforward way to make things</p><h2>Good work,<br />good process<span>.</span></h2><p className="process-blurb">Clear collaboration, considered choices, and just the right amount of happy accidents.</p></FadeIn></div><div className="process-steps">{steps.map(([num, title, copy], index) => <FadeIn key={num} delay={index * .1}><article className="process-step"><span>{num}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={19} aria-hidden="true" /></article></FadeIn>)}</div></section>
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const onSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true) }
  return <section className="contact-section" id="contact"><FadeIn><div className="contact-heading"><p className="eyebrow">Have a good one in mind?</p><h2>Let&apos;s make<br /><span>something</span><br />matter<span className="heading-period">.</span></h2><div className="contact-sparkle"><Sparkles size={34} strokeWidth={1.2} /></div></div></FadeIn><div className="contact-bottom"><FadeIn><div className="contact-direct"><p>Tell me what you&apos;re dreaming up.</p><a href="mailto:studio@vegavega.design">studio@vegavega.design <ArrowUpRight size={16} /></a><div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="https://dribbble.com/" target="_blank" rel="noreferrer" aria-label="Dribbble"><Dribbble size={18} /></a></div></div></FadeIn><FadeIn delay={.12}><form className="contact-form" onSubmit={onSubmit}><label htmlFor="contact-email">Leave your email and I&apos;ll be in touch</label><div className="email-field"><input id="contact-email" type="email" placeholder="you@somewhere.com" required /><button type="submit" aria-label="Send your email"><ArrowRight size={19} /></button></div><span className={`form-message ${submitted ? 'is-visible' : ''}`} role="status">{submitted ? 'Thanks! This sample form is ready to connect to your inbox.' : 'Just a human reply. No mailing list.'}</span></form></FadeIn></div></section>
}

function Footer() {
  return <FadeIn><footer className="footer"><a href="#home" className="footer-logo">vega<span>®</span></a><span>Independent by nature. Creative by design.</span><a href="#home" className="back-top">Back to top <ChevronDown size={14} className="back-top-icon" /></a><small>© 2025 Vega / Independent creative practice</small></footer></FadeIn>
}

export default function App() {
  return <main className="site-shell"><Hero /><Marquee /><About /><Services /><Projects /><Pricing /><Process /><Contact /><Footer /></main>
}
