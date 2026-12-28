import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Dialog, Press, Reveal } from './UI'

const files = import.meta.glob('./assets/kitchens/*.webp',{eager:true,import:'default'})
const base = import.meta.env.BASE_URL
const publicImages = {20:base+'images/loft-1300.webp',190:base+'images/marta-1680.webp'}
const url = id => publicImages[id] || files['./assets/kitchens/'+id+'.webp']
const works = [
  [334,'Светлая угловая кухня с подсветкой'],
  [337,'Кухня с тёмными верхними шкафами'],
  [333,'Кухня со столешницей под дерево'],
  [336,'Кухня со светлыми фасадами и открытыми полками'],
  [335,'Белая кухня с подвесными светильниками'],
  [338,'Мебель в прихожей'],
  [339,'Шкаф для стиральной и сушильной машин'],
  [340,'Шкаф в постирочной'],
].map(([id,name])=>({id,name}))
const range = (first,last) => Array.from({length:last-first+1},(_,i)=>i+first)
// These full-size files are byte-for-byte copies of the corresponding catalogue covers.
const repeatedCovers = new Set([49,50,76,77,79,80,82,83,92,93,105,106,120,123,125,133,144,
  151,156,161,164,166,167,171,178,185,187,191,204,210,220,239,253,288,289,310,311,314,327])
const designs = [
  ['Альберо',8,48,56], ['Виано',10,81,90], ['Перо',12,105,110], ['Паола',14,91,104],
  ['Фортуна',16,78,80], ['Ройс',18,223,266], ['Лофт',20,138,147], ['Скала',22,57,77],
  ['Фенис',24,314,332], ['Мелисса',26,111,124], ['Капри',28,125,137], ['Арка',30,171,178],
  ['Тренто',32,210,222], ['Олива',34,158,164], ['Монца',36,191,209], ['Марта',38,179,190],
  ['Квадро',40,267,302], ['Гарда',42,303,313], ['Империя',44,148,157], ['Гранд',46,165,170],
].map(([name,id,first,last])=>({id,name,photos:[id,id+1,...range(first,last).filter(photo=>!repeatedCovers.has(photo))].map(id=>({id,name:'Дизайн-проект «'+name+'»'}))}))
const videos = [
  ['Арка',30], ['Гарда',42], ['Квадро',40], ['Марта',38], ['Монца',36], ['Ройс и Монца',18],
  ['Ройс',18], ['Ройс Белый',18], ['Тренто',32], ['Фенис 3D',24], ['Фенис Сталь',24], ['Фенис',24],
].map(([name,id],i)=>({name,id,href:'https://vkvideo.ru/video_ext.php?oid=-107371339&id='+(456239315+i)+'&hd=2'}))
const categories = ['Готовые работы','Дизайн-проекты','Видеообзоры']

export function Photo({id,alt,sizes}) {
  return <img loading="lazy" src={url(id)} alt={alt} decoding="async"
    srcSet={base+'thumbs/'+id+'.webp 420w, '+url(id)+' '+(widths[id] || 1300)+'w'}
    sizes={sizes || '(max-width: 700px) 46vw, 23vw'} />
}
const widths = {6:1680,7:1680,8:953,10:953,12:953,14:953,16:1680,22:953,24:953,26:1280,28:953,
  38:1573,40:1280,42:953,44:1280,333:489,334:489,335:488,336:489,337:489,338:470,339:1680,340:1680}

export function Lightbox({photos, start, close}) {
  const [index, setIndex] = useState(start)
  const reduced = useReducedMotion()
  const touch = useRef(null)
  const {name,id} = photos[index]
  const count = photos.length
  const next = delta=>setIndex(i=>(i+delta+count)%count)
  useEffect(()=>{
    function key(e) {
      if(e.key==='ArrowRight') next(1)
      if(e.key==='ArrowLeft') next(-1)
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[count])
  function swipe(e) {
    if (!touch.current) return
    const dx=e.changedTouches[0].clientX-touch.current.clientX
    const dy=e.changedTouches[0].clientY-touch.current.clientY
    if (Math.abs(dx)>44 && Math.abs(dx)>Math.abs(dy)*1.5) next(dx<0?1:-1)
    touch.current=null
  }
  return <Dialog title={name} close={close} full>
    <div className="lightbox" onTouchStart={e=>{touch.current=e.touches.length===1 ? e.touches[0] : null}} onTouchEnd={swipe}>
      <AnimatePresence initial={false}>
        <motion.img key={id} src={url(id)} alt={name} draggable={false}
          initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.25}} />
      </AnimatePresence>
    </div>
    <div className="switcher flex items-center justify-center">
      <Press className="text-control" aria-label="Предыдущее фото" onClick={()=>next(-1)}>Предыдущее</Press>
      <span aria-live="polite">{index+1} / {count}</span>
      <Press className="text-control" aria-label="Следующее фото" onClick={()=>next(1)}>Следующее</Press>
    </div>
  </Dialog>
}

export default function Gallery({open}) {
  const [tab,setTab] = useState(0)
  const [limit,setLimit] = useState(4)
  const items = [works,designs,videos][tab]
  const expanded = limit>=items.length
  return <section id="kitchens" className="wrap section">
    <Reveal className="section-head">
      <h2>Наши кухни вживую</h2>
      <div className="filters flex" role="group" aria-label="Раздел портфолио">
        {categories.map((label,i)=><Press key={i} aria-pressed={tab===i}
          onClick={()=>{setTab(i);setLimit(4)}}>{label}</Press>)}
      </div>
    </Reveal>
    <div className="gallery grid grid-cols-2 md:grid-cols-4">
      {items.slice(0,limit).map(({name,id,photos,href},i)=>{
        return <Reveal key={tab+'-'+i} delay={(i%4)*.075}>
          <Press kind="card" className="tile" {...(href ? {href,target:'_blank',rel:'noopener noreferrer'} :
            {onClick:()=>open({photos:photos || works,start:photos ? 0 : i})})}>
            <span className="tile-image"><Photo id={id} alt={tab ? 'Кухня «'+name+'»' : name} />
              <span className="tile-action">{href ? 'Видео' : 'Смотреть'}</span>
            </span>
            {tab>0 && <span className="caption">{name} {!href && <span>{photos.length} фото</span>}</span>}
          </Press>
        </Reveal>
      })}
    </div>
    <Reveal className="flex justify-center">
      <Press className="outline-btn more" onClick={()=>{
        if(expanded) document.getElementById('kitchens').scrollIntoView()
        setLimit(expanded?4:limit+8)
      }}>{expanded ? <>Свернуть</> : <>Показать ещё</>}</Press>
    </Reveal>
  </section>
}
