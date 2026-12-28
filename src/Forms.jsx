import { Press } from './UI'
import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { channels, layouts, finishes, validate } from './options'

const mask = '+7 (___) ___-__-__'
function PhoneField({value, change}) {
  const format = digits => {
    let i = 0
    return mask.replaceAll('_', () => digits[i++] || '_')
  }
  function update(input, raw, caret) {
    const digits = raw.replace(/\D/g,'')
    const prefix = raw.startsWith('+7') || (digits.length > 10 && /^[78]/.test(digits)) ? 1 : 0
    const next = digits.slice(prefix, prefix+10)
    const count = Math.max(0, raw.slice(0,caret).replace(/\D/g,'').length - prefix)
    const pos = [...mask.matchAll(/_/g)][count]?.index ?? mask.length
    change('phone', next)
    input.value = format(next)
    input.setSelectionRange(pos,pos)
  }
  return <label className="field">Телефон
    <input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder={mask}
      value={format(value)} onChange={e => update(e.target, e.target.value, e.target.selectionStart)}
      onClick={e => {
        const first = e.target.value.indexOf('_')
        if (first >= 0 && e.target.selectionStart > first) e.target.setSelectionRange(first,first)
      }}
      onFocus={e => {
        const input = e.target
        if (!value) input.setSelectionRange(4,4)
      }}
      onPaste={e => {
        const raw = e.clipboardData.getData('text')
        if (raw.replace(/\D/g,'').length < 10) return
        e.preventDefault()
        update(e.target,raw,raw.length)
      }}
      onKeyDown={e => {
        if (e.key !== 'Backspace' && e.key !== 'Delete') return
        const input = e.target
        const {selectionStart:start,selectionEnd:end} = input
        if (start !== end) return
        e.preventDefault()
        const index = input.value.slice(4,start).replace(/\D/g,'').length - (e.key === 'Backspace' ? 1 : 0)
        if (index >= 0 && index < value.length) {
          const raw = value.slice(0,index) + value.slice(index+1)
          update(input,raw,index)
        }
      }} />
  </label>
}

function PlanSketch({index}) {
  return <svg className="plan-sketch" width="44" height="28" viewBox="0 0 44 28"
    fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {index===0 && <>
      <rect x="1" y="10" width="42" height="8" />
      <path d="M15 10v8M29 10v8" />
    </>}
    {index===1 && <>
      <path d="M1 1h42v8H9v18H1Z" />
      <path d="M9 1v8M26 1v8M1 9h8M1 18h8" />
    </>}
    {index===2 && <>
      <rect x="1" y="1" width="42" height="8" />
      <path d="M15 1v8M29 1v8" />
      <rect x="8" y="18" width="28" height="8" />
      <path d="M22 18v8" />
    </>}
    {index===3 && <>
      <rect x="1" y="1" width="42" height="26" strokeDasharray="3 3" />
      <text x="22" y="14" textAnchor="middle" dominantBaseline="central"
        stroke="none" fill="currentColor" fontSize="15">?</text>
    </>}
  </svg>
}
function Options({items, name, data, change}) {
  return <div className={'options '+name}>
    {items.map((item,i) => <Press as={motion.label} key={item} kind="card">
      <input type="radio" name={name} value={item} checked={data[name]===item} onChange={()=>change(name,item)} />
      {name==='layout' && <PlanSketch index={i} />}
      {item}
    </Press>)}
  </div>
}

const prompts = ['Какая планировка вам подходит?', 'Какая длина у кухни?', 'Какие фасады вы хотите?', 'Куда прислать расчёт?']
const action = {estimate:'Получить расчёт', callback:'Заказать звонок', visit:'Записаться на замер'}
export default function LeadForm({kind}) {
  const quiz = kind === 'estimate'
  const reduced = useReducedMotion()
  const [step, setStep] = useState(quiz ? 1 : 4)
  const [data, setData] = useState({kind, name:'', phone:'', address:'', length:'', measure:false, consent:false})
  const [status, setStatus] = useState('')
  const [error,setError] = useState('')
  const pending = useRef(false)
  const root = useRef(null)
  const busy = status === 'pending'
  function change(key,value) {
    setData(prev=>({...prev,[key]:value}))
    setError('')
  }
  function go(to) {
    setError('')
    setStep(to)
    requestAnimationFrame(() => {
      root.current?.querySelector('h3')?.focus({preventScroll:true})
      if (!root.current) return
      const {top, bottom} = root.current.getBoundingClientRect()
      if (top < 105 || bottom > innerHeight - 20) root.current.scrollIntoView({block:'center'})
    })
  }
  async function submit(e) {
    e.preventDefault()
    if (pending.current) return
    const problem = validate(data,step)
    if (problem) return setError(problem)
    if (step < 4) return go(step+1)
    pending.current = true
    setStatus('pending')
    setError('')
    try {
      const result = await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data),signal:AbortSignal.timeout(15000)})
      if (!result.ok || (await result.json()).ok !== true) throw Error()
      setStatus('ok')
    } catch {
      setError('Не удалось отправить заявку. Данные сохранены в форме. Попробуйте ещё раз или позвоните нам.')
      setStatus('')
    } finally { pending.current = false }
  }
  if (status === 'ok') return <div className="success" role="status">
    <Check size={44}  strokeWidth={2} /><h3>Заявка принята</h3>
    <p>{quiz ? 'Свяжемся с вами в ' + data.channel + '.' : 'Мы свяжемся с вами в ближайшее время.'}</p>
  </div>
  return <form ref={root} noValidate onSubmit={submit} aria-label={action[kind]}>
    {quiz && <div className="progress flex items-center gap-5">
      Шаг {step} из 4
      <div role="progressbar" aria-label="Расчёт кухни" aria-valuenow={step} aria-valuemin="0" aria-valuemax="4">
        <span style={{transform:'scaleX('+step/4+')'}} />
      </div>
    </div>}
    <fieldset disabled={busy}>
      <motion.div key={step} className="fields" initial={reduced ? false : {opacity:0,y:16}}
        animate={{opacity:1,y:0}} transition={{duration:.5,ease:[.22,1,.36,1]}}>
        {quiz && <h3 tabIndex={-1}>{prompts[step-1]}</h3>}
        {step===1 && <Options {...{data,change}} items={layouts} name="layout" />}
        {step===2 && <>
          <label className="field">Общая длина гарнитура, см
            <input name="length" inputMode="numeric" placeholder="Длина в сантиметрах" maxLength={4}
              disabled={data.measure} value={data.length} onChange={e=>change('length',e.target.value.replace(/\D/g,''))} />
          </label>
          <label className="tick"><input type="checkbox" checked={data.measure} onChange={e=>change('measure',e.target.checked)} />Не знаю, нужен бесплатный замер</label>
        </>}
        {step===3 && <Options {...{data,change}} items={finishes} name="finish" />}
        {step===4 && <>
          {quiz ? <Options {...{data,change}} items={channels} name="channel" /> :
            <label className="field">Имя<input name="name" autoComplete="given-name" maxLength={60} placeholder="Ваше имя" value={data.name} onChange={e=>change('name',e.target.value)} /></label>}
          <PhoneField value={data.phone} change={change} />
          {kind==='visit' && <label className="field">Адрес замера<input name="address" autoComplete="street-address" maxLength={200} placeholder="Населённый пункт, улица, дом" value={data.address} onChange={e=>change('address',e.target.value)} /></label>}
          <label className="tick"><input type="checkbox" checked={data.consent} onChange={e=>change('consent',e.target.checked)} />Даю согласие на обработку данных для связи по заявке</label>
        </>}
      </motion.div>
      {error && <p role="alert">{error}</p>}
      <div className="form-actions flex items-center gap-4">
        {quiz && step>1 && <Press type="button" className="outline-btn" aria-label="Назад" onClick={()=>go(step-1)}>Назад</Press>}
        <Press className="cta" type="submit">
          {step<4 ? <>Далее</> : busy ? <>Отправляем</> : <>{action[kind]}</>}
        </Press>
      </div>
    </fieldset>
  </form>
}
