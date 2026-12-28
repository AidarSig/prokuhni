import { validate } from '../src/options.js'

const active = new Set()
const labels = {estimate:'Расчёт кухни', callback:'Обратный звонок', visit:'Бесплатный замер'}

export async function receive(data, env, send = fetch) {
  if (!data || typeof data !== 'object' || validate(data)) return false
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = env
  if (!token || !chat || active.has(data.phone)) return false
  const {kind, name, phone, address, layout, measure, length, finish, channel} = data
  const lines = [labels[kind], '+7' + phone]
  if (kind === 'estimate') {
    lines.push('Планировка — ' + layout, measure === true ? 'Нужен замер' : 'Длина — ' + length + ' см',
      'Фасад — ' + finish, 'Ответить в ' + channel)
  } else {
    lines.push(name.trim())
    if (kind === 'visit') lines.push(address.trim())
  }
  active.add(phone)
  try {
    const response = await send('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({chat_id:chat, text:lines.join('\n')}),
    })
    return response.ok && (await response.json()).ok === true
  } catch {
    return false
  } finally {
    active.delete(phone)
  }
}

export default async function lead(req, res, env = process.env) {
  const reply = (ok, code = 200) => {
    res.writeHead(code, {'Content-Type':'application/json', 'Cache-Control':'no-store'})
    res.end(JSON.stringify({ok}))
  }
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json') ||
      req.headers['sec-fetch-site'] === 'cross-site') return reply(false, 400)
  try {
    let body = ''
    if (req.body === undefined) {
      req.setEncoding('utf8')
      for await (const chunk of req) {
        body += chunk
        if (body.length > 4096) return reply(false, 413)
      }
    }
    const data = req.body ?? JSON.parse(body)
    reply(await receive(data, env))
  } catch {
    reply(false, 400)
  }
}
