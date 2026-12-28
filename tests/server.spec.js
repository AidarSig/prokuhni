import {test,expect} from '@playwright/test'
import {receive} from '../api/lead.js'

test('Обработчик проверяет поля, настройки и ответ Telegram',async()=>{
  const data = {kind:'estimate',layout:'Угловая',length:'320',finish:'МДФ',phone:'9123456789',channel:'Telegram',consent:true}
  const env = {TELEGRAM_BOT_TOKEN:'test',TELEGRAM_CHAT_ID:'test'}
  let calls = 0
  const send = async (url,{body})=>{
    calls++
    const {text} = JSON.parse(body)
    for (const value of ['Угловая','320','МДФ','Telegram','9123456789']) expect(text).toContain(value)
    return Response.json({ok:true})
  }
  expect(await receive(data,{},send)).toBe(false)
  for(const key of Object.keys(data)) expect(await receive({...data,[key]:null},env,send)).toBe(false)
  expect(calls).toBe(0)
  expect(await receive(data,env,send)).toBe(true)
  expect(calls).toBe(1)
  expect(await receive(data,env,async()=>Response.json({ok:false}))).toBe(false)
  expect(await receive(data,env,async()=>Response.json({ok:true},{status:500}))).toBe(false)
  expect(await receive(data,env,async()=>{throw Error()})).toBe(false)
})
