import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const url = process.env.QA_URL || 'http://127.0.0.1:4174/prokuhni/'
const heroFrames = Array.from({length:95}, (_,i) => 'hero-frames/' + String(i).padStart(3,'0') + '.webp')
test.describe.configure({ mode: 'parallel', timeout: 100000 })

test('Исходный HTML, разметка и ассеты', async ({ request }) => {
  const invalid = await request.post(new URL('/api/lead',url).href,{data:{}})
  expect(await invalid.json()).toEqual({ok:false})
  const html = await (await request.get(url)).text()
  for (const tag of ['description', 'og:title', 'og:description', 'og:image']) {
    expect(html).toContain('"' + tag + '" content="')
  }
  expect(html).toContain('<title>Кухни на заказ в Ижевске')
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])
  expect(schema).toMatchObject({ '@type': 'LocalBusiness', telephone: '+79588439925' })
  const image = new URL(html.match(/property="og:image" content="(.*?)"/)[1])
  expect(image.origin).toEqual(new URL(schema.url).origin)
  for (const file of [image.pathname.slice(1), 'favicon.png', 'logo.png',
    ...heroFrames,
    ...Array.from({length:110},(_,i)=>'frames/process/'+String(i).padStart(3,'0')+'.webp'),
    'images/graphite-960.webp', 'images/graphite-1680.webp', 'images/marta-960.webp',
    'images/marta-1680.webp', 'images/loft-960.webp', 'images/loft-1300.webp']) {
    const response = await request.get(url + file)
    expect(response.ok()).toBeTruthy()
    expect(response.headers()['content-type']).toMatch(/^image\//)
    if (file === 'logo.png') expect((await response.body()).equals(readFileSync('input/old-site/прокухни18.рф_files/_.png'))).toBe(true)
  }
})

async function drag(cdp, x, y, dx, dy) {
  const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
  await touch('touchStart', [{x,y}])
  for (let i=1;i<=12;i++) {
    await touch('touchMove', [{x:x+dx*i/12,y:y+dy*i/12}])
  }
  await touch('touchEnd', [])
}

async function checkCanvas(canvas) {
  const state = await canvas.evaluate(el => {
    const ctx = el.getContext('2d')
    const {width, height} = el.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const {a,b,c,d,e,f} = ctx.getTransform()
    const style = getComputedStyle(el)
    return {
      pixels: [el.width, el.height],
      expected: [Math.round(width * dpr), Math.round(height * dpr)],
      matrix: [a,b,c,d,e,f], dpr,
      smoothing: ctx.imageSmoothingEnabled && ctx.imageSmoothingQuality,
      filter: style.filter, transform: style.transform,
    }
  })
  expect(state.pixels).toEqual(state.expected)
  expect(state.matrix).toEqual([state.dpr,0,0,state.dpr,0,0])
  expect(state).toMatchObject({ smoothing:'high', filter:'none', transform:'none' })
}

for (const [width, height] of [[1440,900], [390,844]]) {
  const mobile = width === 390
  const label = mobile ? 'mobile-390' : 'desktop-1440'
  test.describe(label, () => {
    test.use({ viewport: {width,height}, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: mobile ? 3 : 2 })
    test('Страница, заявки, галерея и навигация', async ({page})=>{
      const errors = [], sent = []
      page.on('pageerror', e => errors.push(e.message))
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
      page.on('response', r => { if (r.status()>=400) errors.push(r.url()) })
      const cdp = await page.context().newCDPSession(page)
      const click = locator => mobile ? locator.tap({timeout:5000}) : locator.click({timeout:5000})
      const button = (name,root=page) => root.getByRole('button',{name,exact:true})
      const settle = async (ms=780) => {
        await page.waitForTimeout(ms)
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all([...document.images].filter(el=>el.offsetWidth && (el.complete || el.getBoundingClientRect().top<innerHeight)).map(el=>el.decode()))
        })
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
        expect(await page.locator('button svg, a svg').evaluateAll(icons=>icons.filter(svg=>!svg.closest('.credit a[href="#home"]')).length)).toBe(0)
        expect(await page.locator('button, a').evaluateAll(controls=>controls.filter(el=>/[→←↗↘↙↖↑↓➜➝➞]/u.test(el.textContent)).map(el=>el.textContent))).toEqual([])

      }
      const shot = async (suffix='',fullPage=false) => {
        await settle()
        await page.screenshot({path:'temp/screenshots/'+label+suffix+'.png',scale:'css',fullPage})
      }
      const jump = async id => {
        await page.locator(id).evaluate(el=>el.scrollIntoView())
        await page.waitForTimeout(500)
      }
      const close = async () => {
        await click(button('Закрыть'))
        await expect(page.locator('dialog')).toHaveCount(0)
      }
      const menu = async () => click(button('Открыть меню'))
      let accept = false
      await page.route('**/api/lead',async route=>{
        sent.push(route.request().postDataJSON())
        await new Promise(resolve=>setTimeout(resolve,250))
        await route.fulfill({json:{ok:accept}})
      })
      async function form(root,kind) {
        const submit = root.locator('button[type=submit]')
        const phone = root.locator('input[type=tel]')
        const consent = root.locator('input[type=checkbox]')
        const count = sent.length
        accept=false
        await click(submit)
        await expect(root.getByRole('alert')).toBeVisible()
        if(kind!=='estimate') await root.locator('[name=name]').fill('Тест')
        await click(phone)
        await phone.pressSequentially('9123')
        await expect(phone).toHaveValue('+7 (912) 3__-__-__')
        await click(submit)
        await expect(root.getByRole('alert')).toContainText('10 цифр')
        await phone.focus()
        await phone.evaluate(el=>el.setSelectionRange(10,10))
        await phone.press('Backspace')
        await phone.pressSequentially('3456789')
        await expect(phone).toHaveValue('+7 (912) 345-67-89')
        if(kind==='visit') await root.locator('[name=address]').fill('Тестовый адрес')
        await click(submit)
        await expect(root.getByRole('alert')).toContainText('согласие')
        expect(sent.length).toBe(count)
        await click(consent)
        if (kind!=='callback') await jump('#'+kind)
        await shot('-'+kind)
        await click(submit)
        await expect(submit).toBeDisabled()
        await expect(root.getByRole('alert')).toContainText('Попробуйте')
        await expect(phone).toHaveValue('+7 (912) 345-67-89')
        await expect(consent).toBeChecked()
        expect(sent.at(-1)).toMatchObject({kind,phone:'9123456789',consent:true})
        if(kind==='estimate') expect(sent.at(-1)).toMatchObject({layout:'Угловая',length:'320',finish:'МДФ',channel:'Telegram'})
        accept=true
        await click(submit)
        await expect(root.getByRole('status')).toContainText('Заявка принята')
        expect(sent.length).toBe(count+2)
        if(kind==='estimate') await shot('-confirmed')
      }
      await page.addInitScript(()=>{
        window.sequence = {frames:[], process:[], decoded:[], resized:0}
        const draw = CanvasRenderingContext2D.prototype.drawImage
        CanvasRenderingContext2D.prototype.drawImage = function(image,...args) {
          if (image.src?.includes('/hero-frames/')) window.sequence.frames.push([Number(image.src.slice(-8,-5)),performance.now()])
          if (image.src?.includes('/frames/process/')) window.sequence.process.push(Number(image.src.slice(-8,-5)))
          return draw.call(this,image,...args)
        }
        const decode = HTMLImageElement.prototype.decode
        HTMLImageElement.prototype.decode = async function(){
          await decode.call(this)
          if (this.src.includes('/hero-frames/')) window.sequence.decoded.push(this.src)
        }
      })
      await page.goto(url)
      await shot('-hero')
      await expect(page.locator('h1')).toHaveCount(1)
      await cdp.send('DOM.enable')
      await cdp.send('CSS.enable')
      const {root} = await cdp.send('DOM.getDocument')
      for (const selector of ['h1','.hero .cta','#visit input']) {
        const {nodeId} = await cdp.send('DOM.querySelector', {nodeId:root.nodeId,selector})
        const {fonts} = await cdp.send('CSS.getPlatformFontsForNode', {nodeId})
        if (selector!=='#visit input') expect(fonts.length).toBeGreaterThan(0)
        expect(fonts.every(f=>f.isCustomFont && f.familyName.includes('Onest'))).toBe(true)
      }
      const canvas = page.locator('.hero canvas')
      const pixels = () => canvas.evaluate(c=>c.toDataURL('image/jpeg',.15).length)
      const first=await pixels()
      expect(first).toBeGreaterThan(5000)
      await checkCanvas(canvas)
      await expect(page.locator('.hero')).toHaveCSS('position','sticky')
      await expect.poll(()=>page.evaluate(()=>window.sequence.decoded.slice().sort()),{timeout:12000})
        .toEqual(heroFrames.map(file=>url+file))
      await canvas.evaluate(el=>{
        new MutationObserver(records=>window.sequence.resized+=records.length).observe(el,{attributes:true,attributeFilter:['height','width']})
      })
      expect((await page.locator('.stage').boundingBox()).height/height).toBeCloseTo(1.75)
      await expect(page.locator('.facts dt')).toHaveCount(4)
      await expect(page.locator('.facts')).toHaveCSS('opacity','0')
      await expect(page.locator('.hero h2')).toHaveCount(0)
      const geometry = async () => {
        const [header,title,cta,facts] = await Promise.all(['header','h1','.hero .cta','.facts'].map(sel=>page.locator(sel).boundingBox()))
        expect(title.y).toBeGreaterThan(header.y+header.height)
        expect(cta.y).toBeGreaterThan(title.y+title.height)
        expect(facts.y).toBeGreaterThan(cta.y+cta.height)
      }
      await geometry()
      if (!mobile) {
        const cta = page.locator('.hero .cta')
        await cta.hover()
        await page.waitForTimeout(380)
        const scale = ()=>cta.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a)
        expect(await scale()).toBeGreaterThan(1.02)
        await page.mouse.down()
        await page.waitForTimeout(320)
        expect(await scale()).toBeLessThan(.98)
        await page.mouse.move(700,500)
        await page.mouse.up()
      }
      if(mobile) await drag(cdp,160,590,0,-200)
      else await page.mouse.wheel(0,200)
      await expect.poll(pixels).not.toBe(first)
      await page.waitForTimeout(1600)
      await jump('#home')
      await settle(500)
      await page.evaluate(()=>{window.sequence.frames=[];scrollTo(0,innerHeight*.285)})
      await shot('-mid')
      await geometry()
      const progress = await page.locator('.facts').evaluate(el=>+getComputedStyle(el).opacity)
      expect(progress).toBeGreaterThan(.1)
      expect(progress).toBeLessThan(.95)
      await page.evaluate(()=>scrollTo(0,innerHeight*.375))
      await settle(850)
      await expect(page.locator('.facts')).toHaveCSS('opacity','1')
      await geometry()
      await shot('-half')
      await page.evaluate(()=>scrollTo(0,innerHeight*.75))
      await shot('-scroll')
      await geometry()
      const {frames,resized} = await page.evaluate(()=>window.sequence)
      expect(resized).toBe(0)
      expect(frames.length).toBeGreaterThan(10)
      expect(frames.at(-1)[0]).toBe(heroFrames.length - 1)
      expect(frames.slice(1).every(([n,t],i)=>n>frames[i][0] && t>frames[i][1])).toBe(true)
      await expect(page.locator('.facts')).toHaveCSS('opacity','1')
      expect(Math.abs((await canvas.boundingBox()).y)).toBeLessThan(1)
      await page.evaluate(()=>scrollTo(0,innerHeight*.81))
      await expect(page.locator('.hero-content')).toHaveCSS('opacity','1')
      await expect(page.locator('.copy')).toHaveCSS('opacity','1')
      await expect(page.locator('.hero-content')).toHaveCSS('visibility','visible')
      const exitY = (await page.locator('h1').boundingBox()).y
      expect(exitY).toBeLessThan((await page.locator('.hero').boundingBox()).height*.3)
      await page.evaluate(()=>scrollTo(0,innerHeight*.88))
      await settle(400)
      expect((await page.locator('h1').boundingBox()).y).toBeLessThan(exitY)
      await expect(page.locator('.copy')).toHaveCSS('opacity','1')
      await jump('#home')
      await settle(400)
      await click(page.locator('.guide'))
      await expect.poll(async()=>Math.abs((await page.locator('#advantages').boundingBox()).y)).toBeLessThan(2)
      await expect(page.locator('.facts')).toHaveCSS('opacity','1')
      await settle(750)
      // Scroll through every section before recording the whole page.
      for(let y=height*1.75;y<await page.evaluate(()=>document.body.scrollHeight);y+=height*.62){
        await page.evaluate(y=>scrollTo(0,y),y)
        await page.waitForTimeout(145)
      }
      await settle()
      expect(await page.evaluate(()=>[...document.images].filter(el=>el.offsetWidth).every(img=>img.naturalWidth>0))).toBe(true)
      await jump('#home')
      await shot('-full',true)
      // Collapse both sticky scenes only in the static page overview.
      await page.screenshot({path:'temp/screenshots/'+label+'.png',scale:'css',fullPage:true,style:'.stage{margin-bottom:-75svh!important;}#process{height:100dvh!important;}'})
      await expect(page.locator('header .phone')).toHaveAttribute('href','tel:+79588439925')
      await page.evaluate(()=>scrollTo(0,1))
      await jump('#home')
      if(mobile) {
        await menu()
        await shot('-menu')
        await close()
        await menu()
      }
      await click(page.locator('nav:visible').getByText('Наши кухни'))
      await expect.poll(async()=>Math.abs((await page.locator('#kitchens').boundingBox()).y-height*.1)).toBeLessThan(14)
      await shot('-gallery')
      if (!mobile) {
        const tile = page.locator('.tile').first()
        await tile.hover()
        await page.waitForTimeout(720)
        expect(await tile.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).f)).toBeLessThan(-3)
        expect(await tile.locator('img').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a)).toBeGreaterThan(1.04)
      }
      if(mobile) await expect(page.locator('.quick')).toHaveAttribute('data-visible','true')
      await click(page.locator('.tile').first())
      await shot('-lightbox')
      await expect(page.locator('.switcher')).toContainText('1 / 8')
      const locked=await page.evaluate(()=>scrollY)
      if(mobile) await drag(cdp,300,450,-200,0)
      else await page.keyboard.press('ArrowRight')
      await expect(page.locator('.switcher')).toContainText('2 / 8')
      await click(button('Предыдущее фото'))
      await click(button('Следующее фото'))
      await page.mouse.wheel(0,450)
      await page.waitForTimeout(400)
      expect(await page.evaluate(()=>scrollY)).toBe(locked)
      await close()
      await click(button('Показать ещё'))
      await expect(page.locator('.tile')).toHaveCount(8)
      await click(button('Свернуть'))
      await click(button('Дизайн-проекты'))
      await shot('-design')
      await click(page.locator('.tile').first())
      await expect(page.locator('.switcher')).toContainText('1 / 9')
      await page.keyboard.press('Escape')
      await click(button('Видеообзоры'))
      await expect(page.locator('.tile').first()).toHaveAttribute('href',/^https:\/\/vkvideo.ru/)
      await click(button('Готовые работы'))
      await page.locator('.more').evaluate(el=>el.scrollIntoView({block:'center'}))
      await shot('-transition')
      await click(page.locator('header .logo'))
      await page.waitForTimeout(1450)
      await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0)
      if(mobile) await menu()
      await click(button('Заказать звонок',page.locator(mobile?'dialog':'header')))
      await shot('-modal')
      await form(page.locator('dialog'),'callback')
      await close()
      await click(page.locator('.hero .cta'))
      await page.waitForTimeout(1500)
      await expect.poll(async()=>Math.abs((await page.locator('#estimate').boundingBox()).y-height*.1)).toBeLessThan(14)
      await shot('-quiz')
      const quiz = page.locator('#estimate')
      const sketches = quiz.locator('.plan-sketch')
      await expect(sketches).toHaveCount(4)
      for (const sketch of await sketches.all()) {
        await expect(sketch).toHaveAttribute('fill','none')
        await expect(sketch).toHaveAttribute('stroke','currentColor')
        await expect(sketch).toHaveCSS('stroke-width','1.5px')
        const box=await sketch.boundingBox()
        expect(box.width).toBe(44)
        expect(box.height).toBe(28)
        const card=await sketch.locator('..').boundingBox()
        expect(Math.abs(box.x+22-card.x-card.width/2)).toBeLessThan(1)
      }
      await expect(sketches.last().locator('rect')).toHaveAttribute('stroke-dasharray','3 3')
      await quiz.locator('.layout').screenshot({path:'temp/screenshots/'+label+'-plans.png',scale:'css'})

      const next = async ()=>{
        await click(button('Далее'))
        // Wait until the transition ends so Playwright doesn't reposition a moving label.
        await page.waitForTimeout(580)
      }
      await next()
      await expect(quiz.getByRole('alert')).toBeVisible()
      await click(quiz.getByText('Угловая'))
      await next()
      await click(quiz.getByText(/Не знаю, нужен/))
      await next()
      await click(button('Назад'))
      await page.waitForTimeout(580)
      await expect(quiz.locator('[type=checkbox]')).toBeChecked()
      await click(quiz.getByText(/Не знаю, нужен/))
      await quiz.locator('[name=length]').fill('320')
      await click(button('Назад'))
      await page.waitForTimeout(580)
      await expect(quiz.locator('input:checked')).toHaveValue('Угловая')
      await next()
      await expect(quiz.locator('[name=length]')).toHaveValue('320')
      await shot('-size')
      await next()
      await click(quiz.getByText('МДФ',{exact:true}))
      await shot('-finish')
      await expect(button('Далее')).toBeInViewport({ratio:1})
      await next()
      for(const choice of ['WhatsApp','VK','Telegram']) await click(quiz.getByText(choice,{exact:true}))
      await form(quiz,'estimate')
      if (mobile) await menu()
      await click(page.locator('nav:visible').getByText('Как мы работаем'))
      await expect.poll(async()=>Math.abs((await page.locator('#process').boundingBox()).y)).toBeLessThan(2)
      const process = page.locator('#process')
      const scene = process.locator('.process-scene')
      const cards = process.locator('.step')
      const currentFrame = () => page.evaluate(()=>window.sequence.process.at(-1))
      await expect(scene).toHaveCSS('position','sticky')
      await expect(process.locator('ol')).toHaveCSS('perspective','1000px')
      await expect(cards).toHaveCount(6)
      const scrub = async step => {
        await process.evaluate((el, step) => {
          scrollBy(0,el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*step/5)
        },step)
        await settle(750)
        expect(Math.abs((await scene.boundingBox()).y)).toBeLessThan(1)
        expect(Math.abs((await currentFrame())-109*step/5)).toBeLessThan(.6)
        const styles = await cards.evaluateAll(steps=>steps.map(el=>{
          const style = getComputedStyle(el)
          const matrix = new DOMMatrix(style.transform)
          return {
            x:matrix.m41, scale:matrix.a, angle:Math.atan2(matrix.m23,matrix.m22)*180/Math.PI,
            opacity:Number(style.opacity), detail:Number(getComputedStyle(el.querySelector('p')).opacity)
          }
        }))
        for (const [i,card] of styles.entries()) {
          const d = Math.abs(i-step)
          if (step % 1) {
            if (d===.5) expect(card.opacity).toBeCloseTo(.7,2)
            continue
          }
          expect(card.scale).toBeCloseTo([1.05,.92,.84][Math.min(d,2)],3)
          expect(card.opacity).toBeCloseTo([1,.4,.15][Math.min(d,2)],3)
          expect(card.x).toBeCloseTo(!mobile && !d ? -12 : 0,2)
          expect(card.angle).toBeCloseTo(Math.sign(step-i)*[0,14,26][Math.min(d,2)]*(mobile ? .5 : 1),1)
          if (!d) {
            expect(card.detail).toBe(1)
            await expect(cards.nth(i)).toBeInViewport({ratio:1})
          }
        }
      }
      await scrub(0)
      await checkCanvas(process.locator('canvas'))
      await shot('-process-01')
      if (mobile) await drag(cdp,180,510,0,-160)
      else await page.mouse.wheel(0,230)
      await expect.poll(currentFrame).toBeGreaterThan(0)
      await settle(1400)
      for (const step of [1,2,2.5,3,4,5]) {
        await scrub(step)
        await shot(step===2.5?'-process-mid':'-process-0'+(step+1))
      }
      await scrub(2)
      await scrub(0)
      await click(page.locator('.measure-link a'))
      await page.waitForTimeout(1400)
      await expect(page.locator('#visit h2')).toBeInViewport()
      await form(page.locator('#visit'),'visit')
      await jump('footer')
      await shot('-footer')
      for(const [i,link] of (await page.locator('footer .social').all()).entries()){
        await expect(link).toHaveAttribute('href',i===0?/^https:\/\/wa.me\/79588439925/:/vk.me\/prokuhni18/)
        await link.click({trial:true})
      }
      await click(page.locator('.credit .icon-button'))
      await page.waitForTimeout(1450)
      await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0)
      if (mobile) await menu()
      await click(page.locator('nav:visible').getByText('Контакты'))
      await page.waitForTimeout(1600)
      await expect(page.locator('address')).toBeInViewport()
      if (mobile) {
        await menu()
        await click(page.locator('nav:visible').getByText('Наши кухни'))
        await page.waitForTimeout(1700)
        await expect(page.locator('.quick')).toHaveAttribute('data-visible','true')
        await click(page.locator('.quick a[href="#estimate"]'))
        await page.waitForTimeout(1400)
        await expect(page.locator('#estimate h2')).toBeInViewport()
      }
      await page.goto(url+'?direct#process')
      await expect.poll(async()=>Math.abs((await process.boundingBox()).y)).toBeLessThan(2)
      await expect.poll(currentFrame).toBe(0)
      await page.emulateMedia({reducedMotion:'reduce'})
      await page.goto(url+'?reduced')
      await expect(page.locator('html')).not.toHaveClass(/lenis/)
      await expect(page.locator('.facts')).toHaveCSS('opacity','1')
      expect((await page.locator('.stage').boundingBox()).height).toBeLessThanOrEqual(height+1)
      await expect.poll(()=>page.evaluate(()=>window.sequence.decoded.length)).toBe(1)
      await click(page.locator('.shortcut'))
      await expect(page.locator('#kitchens h2')).toBeInViewport()
      await jump('#process')
      await expect(process.locator('canvas')).toHaveCount(0)
      await expect(scene).toHaveCSS('position','relative')
      for (const card of await cards.all()) {
        await expect(card).toHaveCSS('opacity','1')
        await expect(card).toHaveCSS('transform','none')
      }
      await shot('-process-reduced')
      expect(errors).toEqual([])
    })
  })
}
