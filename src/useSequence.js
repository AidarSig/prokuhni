import { useEffect } from 'react'
import { useMotionValue } from 'framer-motion'

export function useSequence(canvas, progress, directory, { reduced = false, enabled = true, count = 110 } = {}) {
  const smooth = useMotionValue(0)
  useEffect(() => {
    if (!enabled) return
    const element = canvas.current
    const context = element.getContext('2d')
    const frames = Array.from({length: reduced ? 1 : count}, () => new Image())
    const decoded = new Set()
    let size
    let target = reduced ? 0 : progress.get()
    let position = target, shown = -1, raf = 0, previous = 0, disposed = false

    function schedule() {
      if (!raf && !disposed) raf = requestAnimationFrame(draw)
    }
    function draw(time) {
      raf = 0
      // Time-based lerp keeps the same response on 60 and 120 Hz screens.
      const dt = previous ? Math.min(time - previous, 40) : 16
      position += (target - position) * (1 - Math.exp(-dt / 72))
      if (Math.abs(target - position) < .0005) position = target
      smooth.set(position)
      previous = position === target ? 0 : time
      if (position !== target) schedule()

      // Resizing clears the pixels. Resize and repaint together, never between frames.
      if (!size) {
        size = element.getBoundingClientRect()
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const pixelWidth = Math.round(size.width * dpr)
        const pixelHeight = Math.round(size.height * dpr)
        if (element.width !== pixelWidth) element.width = pixelWidth
        if (element.height !== pixelHeight) element.height = pixelHeight
        // Changing the backing store resets the context. Draw in CSS pixels.
        context.setTransform(dpr, 0, 0, dpr, 0, 0)
        context.imageSmoothingEnabled = true
        context.imageSmoothingQuality = 'high'
        shown = -1
      }
      const wanted = Math.round(position * (frames.length - 1))
      let best = shown
      // Hold the closest decoded frame while the rest preload.
      if (decoded.has(wanted)) best = wanted
      else for (const n of decoded) {
        if (best < 0 || Math.abs(n-wanted) < Math.abs(best-wanted)) best = n
      }
      if (best < 0 || best === shown) return
      const image = frames[best]
      const {width, height} = size
      const ratio = Math.max(width/image.naturalWidth, height/image.naturalHeight)
      const w = image.naturalWidth * ratio, h = image.naturalHeight * ratio
      context.drawImage(image, (width-w)/2, (height-h)/2, w, h)
      shown = best
    }
    function resize() {
      size = null
      schedule()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    window.addEventListener('resize',resize)
    resize()

    // Decode the poster first, then bound concurrent work while retaining every Image.
    async function preload(i) {
      const image = frames[i]
      image.fetchPriority = i === 0 ? 'high' : 'low'
      image.decoding = 'async'
      image.src = directory + '/' + String(i).padStart(3, '0') + '.webp'
      try {
        await image.decode()
        if (disposed) return
        decoded.add(i)
        schedule()
      } catch {
        // A missing frame must not interrupt scrubbing through the rest of the film.
      }
    }
    // A deep link or a fast scroll can land anywhere in the sequence.
    const queue = frames.map((_, i) => i)
    function nextFrame() {
      const wanted = target * (frames.length - 1)
      const best = queue.reduce((a,b) => Math.abs(a-wanted) <= Math.abs(b-wanted) ? a : b)
      queue.splice(queue.indexOf(best), 1)
      return best
    }
    preload(nextFrame()).then(()=>{
      for (let worker=0; worker<6; worker++) {
        async function run() {
          while (!disposed && queue.length) await preload(nextFrame())
        }
        run()
      }
    })
    const unsubscribe = progress.on('change', value => {
      if (reduced) return
      target = Math.min(1, Math.max(0, value))
      schedule()
    })
    return () => {
      disposed = true
      observer.disconnect()
      window.removeEventListener('resize',resize)
      cancelAnimationFrame(raf)
      unsubscribe()
    }
  }, [canvas,progress,directory,reduced,enabled,smooth,count])
  return smooth
}

