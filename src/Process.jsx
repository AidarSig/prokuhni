import { useEffect, useRef } from 'react'
import { motion, transform, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Press } from './UI'
import { useSequence } from './useSequence'

const directory = import.meta.env.BASE_URL + 'frames/process'
const steps = [
  ['Заявка','Обсудим ваши пожелания и ответим на вопросы.'],
  ['Проект','Рассчитаем стоимость онлайн за 10 минут. Фотореалистичный 3D-проект подготовим в подарок.'],
  ['Замер','Бесплатно приедем на замер в любую точку Удмуртии. Поможем с расстановкой розеток.'],
  ['Время на выбор','У вас будет время сравнить наш проект с другими предложениями.'],
  ['Договор','Подберём материалы под ваш бюджет и заключим договор.'],
  ['Сборка','Соберём и установим кухню. После монтажа оставим всё в чистоте.'],
]

const scaleAt = transform([0, 1, 2], [1.05, .92, .84])
const opacityAt = transform([0, 1, 2], [1, .4, .15])
const tiltAt = transform([-2, -1, 0, 1, 2], [26, 14, 0, -14, -26])

function Step({ item: [name, description], index, position, reduced }) {
  const offset = useTransform(position, value => index - value)
  const opacity = useTransform(offset, d => opacityAt(Math.abs(d)))
  const glass = useTransform(offset, [-1, 0, 1], [0, 1, 0])
  const transform = useTransform(offset, d => {
    const distance = Math.abs(d)
    const x = Math.max(0, 1 - distance)
    return `translate(calc(var(--shift) * ${x}), calc(var(--stride) * ${d}))
      rotateX(calc(var(--tilt) * ${tiltAt(d)})) scale(${scaleAt(distance)})`
  })
  // On narrow screens the two neighbours show just their number and title.
  const peek = useTransform(offset, d =>
    `translateY(calc(var(--peek) * ${Math.min(1, Math.max(0, -2 * d - 1))}))`)
  const detail = useTransform(offset, d =>
    `max(var(--detail), ${Math.min(1, Math.max(0, 3 - 4 * Math.abs(d)))})`)
  return <motion.li className="step" style={reduced ? {} : { transform, opacity }}>
    <motion.div className="step-glass" aria-hidden="true" style={reduced ? {} : { opacity: glass }} />
    <motion.div className="step-copy" style={reduced ? {} : { transform: peek }}>
      <span className="step-number">0{index + 1}</span>
      <div><h3>{name}</h3><motion.p style={reduced ? {} : { opacity: detail }}>{description}</motion.p></div>
    </motion.div>
  </motion.li>
}

export default function Process() {
  const stage = useRef(null)
  const canvas = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    // The browser may have tried to resolve the fragment before React mounted.
    if (location.hash !== '#process') return
    document.fonts.ready.then(() => {
      if (location.hash === '#process' && !window.scrollY) stage.current?.scrollIntoView()
    })
  }, [])
  const nearby = useInView(stage, { margin: '100% 0px' })
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end end'] })
  const progress = useSequence(canvas, scrollYProgress, directory, { enabled: nearby && !reduced })
  const position = useTransform(progress, value => {
    // Slow down near each reading position without snapping or delaying the film.
    const step = value * (steps.length - 1)
    const fraction = step % 1
    return Math.floor(step) + fraction * fraction * (3 - 2 * fraction)
  })

  return <section ref={stage} id="process" aria-labelledby="process-title" className="relative">
    <div className="process-scene sticky top-0 h-screen isolate overflow-hidden">
      {!reduced && <div className="process-film" aria-hidden="true"><canvas ref={canvas} /></div>}
      <div className="wrap process-layout">
        <h2 id="process-title">Как мы работаем</h2>
        <ol className="process-wheel">
          {steps.map((item, index) => <Step key={item[0]} {...{ item, index, position, reduced }} />)}
        </ol>
        <div className="measure-link">
          <Press href="#visit" className="outline-btn">Записаться на замер</Press>
        </div>
      </div>
    </div>
  </section>
}
