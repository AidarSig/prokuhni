import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'

import { useSequence } from './useSequence'
import { Press } from './UI'

const heroFrameCount = 95

const benefits = [
  ['15 лет','создаём кухни на заказ'], ['10 минут','на онлайн-расчёт'],
  ['3D-проект','кухни в подарок'], ['24/7','бесплатные консультации'],
]

export default function Hero() {
  const stage = useRef(null), canvas = useRef(null), facts = useRef(null), controls = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({target:stage, offset:['start start','end end']})
  const progress = useSequence(canvas, scrollYProgress, import.meta.env.BASE_URL + 'hero-frames', { reduced, count: heroFrameCount })
  const reveal = useTransform(progress, [.27,.5], [0,1])
  const opacity = useTransform(progress, [.27,.5], [0,1])
  const factsY = useTransform(reveal,[0,1],['110%','0%'])
  const controlsAlpha = useTransform(progress,[.25,.4],[1,0])
  const visibility = useTransform(controlsAlpha, value=>value === 0 ? 'hidden' : 'visible')
  const desktopLift = useMotionValue(0), mobileLift = useMotionValue(0)
  useEffect(()=>{
    function measure() {
      const mobile = matchMedia('(max-width:700px) and (orientation:portrait)').matches
      const height = Math.max(0, facts.current.offsetHeight - controls.current.offsetHeight)
      desktopLift.set(mobile ? 0 : height/2)
      mobileLift.set(mobile ? height : 0)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(facts.current)
    observer.observe(controls.current)
    measure()
    return ()=>observer.disconnect()
  },[desktopLift,mobileLift])
  const copyY = useTransform(()=> -desktopLift.get()*reveal.get())
  const actionY = useTransform(()=> -mobileLift.get()*reveal.get())

  return (
    <section ref={stage} id="home" className="stage relative">
      <div id="advantages" className="absolute inset-x-0 bottom-0 pointer-events-none" />
      <div className="hero sticky top-0 isolate flex flex-col overflow-hidden">
        <div className="scene absolute inset-0">
          <canvas ref={canvas} aria-label="Графитовая кухня с островом и красными барными стульями" role="img" />
        </div>
        <motion.div className="hero-content flex flex-1 flex-col items-start justify-center"
          style={reduced ? {} : {y:copyY}}>
          <motion.div className="copy" initial={reduced ? false : {y:18}}
            animate={{y:0}} transition={{duration:.62,ease:[.22,1,.36,1]}}>
            <h1>Кухни на заказ<br />в Ижевске</h1>
            <p>Бесплатный замер по всей Удмуртии<br />и 3D-проект кухни в подарок</p>
          </motion.div>
          <motion.div className="hero-action" style={reduced ? {} : {y:actionY}}>
            <Press className="cta" href="#estimate">Рассчитать стоимость</Press>
          </motion.div>
        </motion.div>
        <div className="hero-bottom relative">
          <motion.div ref={controls} className="controls flex justify-between items-center"
            style={reduced ? {} : {opacity:controlsAlpha,visibility}}>
            <div className="scroll-cue">
              <span className="scroll-track" aria-hidden="true"><span /></span>
              <Press className="guide" href="#advantages">Листайте вниз</Press>
            </div>
            <Press className="shortcut" href="#kitchens">Наши кухни</Press>
          </motion.div>
          <motion.dl ref={facts} aria-label="Преимущества" className="facts"
            style={reduced ? {} : {opacity,y:factsY}}>
            {benefits.map(([value,caption])=><div key={value}>
              <dt>{value}</dt><dd>{caption}</dd>
            </div>)}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
