import { Press } from './UI'


const messengers = [
  {name:'WhatsApp', url:'https://wa.me/79588439925?text='+encodeURIComponent('Начать')},
  {name:'VK Messenger', label:'VK', url:'https://vk.me/prokuhni18'},
]

export function PhoneLink({compact=false}) {
  return <Press className="phone inline-flex items-center" href="tel:+79588439925" aria-label="Позвонить +7 (958) 843-99-25">
    <span className={compact?'header-number':''}>+7 (958) 843-99-25</span>
    {compact && <span className="mobile-phone-label">Позвонить</span>}
  </Press>
}

export function Messengers({expanded=false}) {
  return messengers.map(({name,label,url})=><Press key={name} href={url} target="_blank" rel="noopener noreferrer"
    aria-label={name} className={expanded?'panel-action':'social'}>
    <span>{label || name}</span>
  </Press>)
}
