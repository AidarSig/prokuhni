import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export const spring = {type:'spring',stiffness:380,damping:25}
const hover = {
  button: {scale:1.03,y:-2},
  nav: {y:-2},
  card: {y:-4},
}

export function Press({kind='button', as, ...props}) {
  const reduced = useReducedMotion()
  const Element = as || (props.href ? motion.a : motion.button)
  return <Element {...props} transition={spring}
    whileHover={reduced ? undefined : hover[kind]}
    whileTap={reduced ? undefined : {scale:.96,y:0}} />
}

const transition = { duration:.6, ease:[.22,1,.36,1] }
export function Reveal({children, className='', delay=0}) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : {opacity:0,y:18,filter:'blur(3px)'}}
    whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true, amount:.2}}
    transition={{...transition,delay:reduced ? 0 : delay, duration:reduced ? 0 : transition.duration}}>{children}</motion.div>
}

export function Dialog({title, close, full, children}) {
  const dialog = useRef(null)
  const reduced = useReducedMotion()
  useLayoutEffect(()=>{
    const element = dialog.current
    element.showModal()
    return () => element.close()
  },[])
  return <dialog ref={dialog} aria-label={title} className={full ? 'viewer' : ''} data-lenis-prevent
    onCancel={close} onClick={e=>{if(e.target===dialog.current) close()}}>
    <motion.div className={full ? 'viewer-body' : 'panel'} initial={reduced ? false : {opacity:0,y:16}}
      animate={{opacity:1,y:0}} transition={{...transition,duration:.36}}>
      <div className="dialog-heading flex items-center justify-between gap-2">
        <h2>{title}</h2>
        <Press autoFocus className="text-control" aria-label="Закрыть" onClick={close}>Закрыть</Press>
      </div>
      {children}
    </motion.div>
  </dialog>
}
