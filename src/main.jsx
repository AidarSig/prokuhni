import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, MapPin } from 'lucide-react'
import Process from './Process'
import { Dialog, Press, Reveal } from './UI'
import Hero from './Hero'
import Gallery, { Photo, Lightbox } from './Gallery'
import LeadForm from './Forms'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { Messengers, PhoneLink } from './Contact'
import './styles.css'

const base = import.meta.env.BASE_URL

const ease = [0.22, 1, 0.36, 1]

function usePageScroll(reduced, locked) {
  const scroller = useRef(null)
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.105 })
    function navigate(event) {
      const link = event.target.closest('a[href^="#"]')
      if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const section = document.getElementById(link.hash.slice(1))
      if (!section) return
      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      // Let the mobile dialog unlock the document before Lenis reads the target position.
      requestAnimationFrame(() => lenis.scrollTo(section, { force: true }))
    }
    document.addEventListener('click', navigate, true)
    scroller.current = lenis
    return () => {
      document.removeEventListener('click', navigate, true)
      lenis.destroy()
      scroller.current = null
    }
  }, [reduced])

  useEffect(() => {
    if (!locked) return
    const lenis = scroller.current
    lenis?.stop()
    document.documentElement.classList.add('panel-open')
    return () => {
      document.documentElement.classList.remove('panel-open')
      lenis?.start()
    }
  }, [locked, reduced])
}

function Navigation({ close }) {
  return (
    <nav aria-label="Основное меню">
      <Press kind="nav" href="#kitchens" onClick={close}>Наши кухни</Press>
      <Press kind="nav" href="#advantages" onClick={close}>Преимущества</Press>
      <Press kind="nav" href="#process" onClick={close}>Как мы работаем</Press>
      <Press kind="nav" href="#contacts" onClick={close}>Контакты</Press>
    </nav>
  )
}

function Logo() {
  return <Press href="#home" className="logo" aria-label="ПРО КУХНИ — в начало">
    <img src={base+'logo.png'} width="500" height="104" alt="ПРО КУХНИ" />
  </Press>
}

function Header({ open, reduced }) {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0,100], [0,1])
  return (
    <motion.header initial={reduced?false:{opacity:0,y:16}}
      animate={{opacity:1,y:0}} transition={{duration:.6,ease}}>
      <motion.div className="header-bg" style={{opacity}} />
      <div className="wrap flex items-center justify-between">
        <Logo />
        <Navigation />
        <div className="flex items-center">
          <PhoneLink compact />
          <Press className="outline-btn callback" onClick={()=>open('callback')} aria-haspopup="dialog">Заказать звонок</Press>
          <Press className="menu-toggle" onClick={() => open('menu')} aria-label="Открыть меню" aria-haspopup="dialog">
            Меню
          </Press>
        </div>
      </div>
    </motion.header>
  )
}

function Panel({ panel, open }) {
  const close = () => open(null)
  const menu = panel === 'menu'
  return <Dialog title={menu ? 'Меню' : 'Обратный звонок'} close={close}>
    {menu ? <>
      <Navigation close={close} />
      <Press className="panel-action" href="#estimate" onClick={close}>Рассчитать стоимость</Press>
      <Press className="panel-action" href="#visit" onClick={close}>Бесплатный замер</Press>
      <div className="flex items-center justify-between my-5"><PhoneLink /><div className="flex gap-2"><Messengers /></div></div>
      <Press className="cta" onClick={()=>open('callback')}>Заказать звонок</Press>
    </> : <LeadForm kind="callback" />}
  </Dialog>
}

function Contacts({open}) {
  return <footer id="contacts" className="wrap">
    <Reveal className="footer-grid grid">
      <div><h2>Контакты</h2>
        <div className="flex items-center gap-3"><PhoneLink /><Messengers /></div>
        <Press className="outline-btn" onClick={()=>open('callback')}>Заказать звонок</Press>
      </div>
      <address className="not-italic">
        <MapPin size={28}  strokeWidth={2} />
        Ижевск, ул. Буммашевская, 7/8<br />Здание «ВЕГА», 2-й этаж<br />Офис № 25, склад № 3
      </address>
    </Reveal>
    <Reveal className="credit flex items-center justify-between">
      <Logo /><span>© projectkitchen18 2024</span>
      <Press className="icon-button" href="#home" aria-label="В начало страницы"><ArrowUp  strokeWidth={2} /></Press>
    </Reveal>
  </footer>
}

function QuickBar() {
  const bar = useRef(null)
  useEffect(()=>{
    const blocks = ['home','estimate','visit','contacts'].map(id=>document.getElementById(id))
    const visible = new Set()
    const header = document.querySelector('header')
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      bar.current.inert = visible.size > 0
      bar.current.dataset.visible = String(visible.size === 0)
    },{rootMargin:`-${Math.ceil(header.offsetHeight)+2}px 0px 0px`})
    blocks.forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <div ref={bar} className="quick" inert data-visible="false">
    <Press href="tel:+79588439925">Позвонить</Press>
    <Press href="#estimate">Рассчитать</Press>
  </div>
}

function App() {
  const [panel,setPanel] = useState(null)
  const reduced = useReducedMotion()
  usePageScroll(reduced,Boolean(panel))
  return <MotionConfig reducedMotion="user">
    <Header open={setPanel} reduced={reduced} />
    <main>
      <Hero />
      <Gallery open={setPanel} />
      <section id="estimate" className="band">
        <div className="wrap split grid">
          <div><Reveal><h2>Расчёт стоимости кухни</h2>
            <p>Ответьте на вопросы. Рассчитаем стоимость и пришлём её в выбранный мессенджер.</p>
          </Reveal>
          <Reveal delay={.08} className="drawing"><Photo id={7} alt="Чертёж и интерьер кухни с подсветкой" sizes="45vw" /></Reveal></div>
          <Reveal delay={.1} className="form-wrap"><LeadForm kind="estimate" /></Reveal>
        </div>
      </section>
      <Process />
      <section id="visit" className="band">
        <div className="wrap split grid">
          <Reveal><h2>Бесплатный замер</h2>
            <p>Выезжаем по всей Удмуртии. Оставьте контакты и адрес, чтобы договориться о времени.</p>
          </Reveal>
          <Reveal delay={.1} className="form-wrap"><LeadForm kind="visit" /></Reveal>
        </div>
      </section>
    </main>
    <Contacts open={setPanel} />
    <QuickBar />
    {panel && (panel.photos ? <Lightbox {...panel} close={()=>setPanel(null)} /> :
      <Panel key={panel} panel={panel} open={setPanel} />)}
  </MotionConfig>
}

createRoot(document.getElementById('root')).render(<App />)
